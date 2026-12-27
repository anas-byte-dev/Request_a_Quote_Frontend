export interface ServiceRequest {
  id: number;
  title: string;
  category: string;
  budget: number;
  city: string;
  quoteCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRequestPayload {
  title: string;
  category: string;
  budget: number;
  city: string;
}

export interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string>;
}
