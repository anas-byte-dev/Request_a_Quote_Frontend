import { API_BASE_URL } from "./constants";
import type {
  ApiErrorResponse,
  CreateRequestPayload,
  ServiceRequest,
} from "../types/request";

const REQUEST_TIMEOUT_MS = 12_000;

export class ApiError extends Error {
  status: number;
  fieldErrors: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fieldErrors: Record<string, string> = {}
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

function isServiceRequest(value: unknown): value is ServiceRequest {
  if (!value || typeof value !== "object") {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "number" &&
    typeof item.title === "string" &&
    typeof item.category === "string" &&
    typeof item.budget === "number" &&
    typeof item.city === "string" &&
    typeof item.quoteCount === "number" &&
    typeof item.createdAt === "string"
  );
}

async function parseJsonSafely(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(
        "The request timed out. Please check your connection and try again.",
        408
      );
    }
    throw new ApiError(
      "Could not reach the server. Please make sure the backend is running on port 5000.",
      0
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchRequests(
  category: string
): Promise<ServiceRequest[]> {
  const query =
    category && category !== "All"
      ? `?category=${encodeURIComponent(category)}`
      : "";

  const response = await fetchWithTimeout(`${API_BASE_URL}/api/requests${query}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  const body = await parseJsonSafely(response);

  if (!response.ok) {
    const errorBody = (body || {}) as ApiErrorResponse;
    throw new ApiError(
      errorBody.message || "Failed to load service requests.",
      response.status,
      errorBody.errors || {}
    );
  }

  if (
    !body ||
    typeof body !== "object" ||
    !Array.isArray((body as { data?: unknown }).data)
  ) {
    throw new ApiError(
      "Received an unexpected response from the server.",
      response.status
    );
  }

  const rawItems = (body as { data: unknown[] }).data;
  if (!rawItems.every(isServiceRequest)) {
    throw new ApiError(
      "Some request records returned by the server were invalid.",
      response.status
    );
  }

  return rawItems;
}

export async function createRequest(
  payload: CreateRequestPayload
): Promise<ServiceRequest> {
  const response = await fetchWithTimeout(`${API_BASE_URL}/api/requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const body = await parseJsonSafely(response);

  if (!response.ok) {
    const errorBody = (body || {}) as ApiErrorResponse;
    throw new ApiError(
      errorBody.message || "Could not create your request. Please try again.",
      response.status,
      errorBody.errors || {}
    );
  }

  const created =
    body && typeof body === "object"
      ? (body as { data?: unknown }).data
      : null;

  if (!isServiceRequest(created)) {
    throw new ApiError(
      "The server saved something unexpected. Please refresh to check the list.",
      response.status
    );
  }

  return created;
}
