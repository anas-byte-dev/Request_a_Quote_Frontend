import React from "react";
import type { ServiceRequest } from "../types/request";
import { RequestCard } from "./RequestCard";

interface RequestListProps {
  requests: ServiceRequest[];
  loading: boolean;
  error: string | null;
  selectedCategory: string;
  onRetry: () => void;
  onClearFilter: () => void;
}

function RequestSkeleton() {
  return (
    <div
      className="skeleton-list"
      role="status"
      aria-live="polite"
      aria-label="Loading service requests"
    >
      {[1, 2, 3].map((item) => (
        <div key={item} className="skeleton-card" aria-hidden="true">
          <div className="skeleton-row">
            <div className="skeleton-pill skeleton-w-24" />
            <div className="skeleton-pill skeleton-w-20" />
          </div>
          <div className="skeleton-line skeleton-w-75" />
          <div className="skeleton-divider" />
          <div className="skeleton-meta-row">
            <div className="skeleton-line skeleton-w-20" />
            <div className="skeleton-line skeleton-w-20" />
            <div className="skeleton-line skeleton-w-24 skeleton-right" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function RequestList({
  requests,
  loading,
  error,
  selectedCategory,
  onRetry,
  onClearFilter,
}: RequestListProps) {
  if (loading) {
    return <RequestSkeleton />;
  }

  if (error) {
    return (
      <div className="state-box state-error" role="alert">
        <p className="state-title">Could not load requests</p>
        <p className="state-text">{error}</p>
        <button type="button" className="btn-secondary" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  if (requests.length === 0) {
    const isFiltered = selectedCategory !== "All";
    return (
      <div className="state-box">
        <p className="state-title">
          {isFiltered
            ? `No requests in ${selectedCategory}`
            : "No service requests yet"}
        </p>
        <p className="state-text">
          {isFiltered
            ? "Try another category or post a new request using the form."
            : "Be the first to add a request using the form."}
        </p>
        {isFiltered && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onClearFilter}
          >
            Show all categories
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="request-list">
      {requests.map((item, index) => (
        <div
          key={item.id}
          className="request-card-enter"
          style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
        >
          <RequestCard request={item} />
        </div>
      ))}
    </div>
  );
}
