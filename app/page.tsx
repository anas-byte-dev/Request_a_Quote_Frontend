"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CategoryFilter } from "../components/CategoryFilter";
import { Header } from "../components/Header";
import { RequestForm } from "../components/RequestForm";
import { RequestList } from "../components/RequestList";
import { ApiError, fetchRequests } from "../lib/api";
import type { ServiceRequest } from "../types/request";

export default function HomePage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadRequests = useCallback(async (category: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchRequests(category);
      setRequests(data);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Something went wrong while loading requests.");
      }
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests(selectedCategory);
  }, [selectedCategory, loadRequests]);

  function handleSelectCategory(category: string) {
    if (category === selectedCategory) {
      return;
    }
    setSelectedCategory(category);
  }

  function handleRequestCreated(created: ServiceRequest) {
    if (selectedCategory === "All" || selectedCategory === created.category) {
      setRequests((prev) => [created, ...prev]);
      setError(null);
    } else {
      setSelectedCategory("All");
    }
  }

  const countLabel =
    requests.length === 1 ? "1 request" : `${requests.length} requests`;

  return (
    <div id="top" className="page-shell">
      <Header />

      <main className="container main-content">
        <section className="page-intro">
          <div>
            <h1 className="page-title">Service Requests</h1>
            <p className="page-description">
              View active quote requests from customers in the UAE or post your
              own job to receive quotes in AED.
            </p>
          </div>
          {!loading && !error && (
            <div className="count-summary" aria-live="polite">
              {countLabel}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            </div>
          )}
        </section>

        <div className="content-grid">
          <div className="requests-column">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              disabled={loading}
            />

            <RequestList
              requests={requests}
              loading={loading}
              error={error}
              selectedCategory={selectedCategory}
              onRetry={() => loadRequests(selectedCategory)}
              onClearFilter={() => setSelectedCategory("All")}
            />
          </div>

          <aside className="form-column">
            <RequestForm onCreated={handleRequestCreated} />
          </aside>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>GetMyServ &middot; Sample assessment application</span>
          <span>Budgets shown in AED</span>
        </div>
      </footer>
    </div>
  );
}
