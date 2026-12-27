import React from "react";
import type { ServiceRequest } from "../types/request";

interface RequestCardProps {
  request: ServiceRequest;
}

function formatBudget(amount: number): string {
  return `AED ${amount.toLocaleString("en-US")}`;
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return "Recently";
  }
  return date.toLocaleDateString("en-AE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatQuoteLabel(count: number): string {
  if (count === 0) {
    return "0 quotes";
  }
  if (count === 1) {
    return "1 quote";
  }
  return `${count} quotes`;
}

export function RequestCard({ request }: RequestCardProps) {
  const hasQuotes = request.quoteCount > 0;

  return (
    <article className="request-card">
      <div className="request-card-top">
        <span className="category-badge">{request.category}</span>
        <span className={`quote-pill ${hasQuotes ? "quote-pill-active" : ""}`}>
          {formatQuoteLabel(request.quoteCount)}
        </span>
      </div>

      <h3 className="request-title">{request.title}</h3>

      <div className="request-meta">
        <div className="meta-item">
          <span className="meta-label">Budget</span>
          <span className="meta-value budget-value">
            {formatBudget(request.budget)}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-label">City</span>
          <span className="meta-value">{request.city}</span>
        </div>
        <div className="meta-item meta-date">
          <span className="meta-label">Posted</span>
          <span className="meta-value">{formatDate(request.createdAt)}</span>
        </div>
      </div>
    </article>
  );
}
