"use client";

import React, { useState } from "react";
import { ApiError, createRequest } from "../lib/api";
import { SERVICE_CATEGORIES } from "../lib/constants";
import type { ServiceRequest } from "../types/request";

interface RequestFormProps {
  onCreated: (created: ServiceRequest) => void;
}

interface FormValues {
  title: string;
  category: string;
  budget: string;
  city: string;
}

const INITIAL_VALUES: FormValues = {
  title: "",
  category: "",
  budget: "",
  city: "",
};

function validateForm(values: FormValues): Record<string, string> {
  const errors: Record<string, string> = {};

  const trimmedTitle = values.title.trim();
  if (!trimmedTitle) {
    errors.title = "Title is required.";
  } else if (trimmedTitle.length < 3) {
    errors.title = "Title must be at least 3 characters.";
  } else if (trimmedTitle.length > 120) {
    errors.title = "Title must not exceed 120 characters.";
  }

  if (!values.category) {
    errors.category = "Please select a category.";
  }

  const trimmedBudget = values.budget.trim();
  if (!trimmedBudget) {
    errors.budget = "Budget in AED is required.";
  } else {
    const parsed = Number(trimmedBudget);
    if (!Number.isFinite(parsed)) {
      errors.budget = "Budget must be a valid number.";
    } else if (!Number.isInteger(parsed)) {
      errors.budget = "Budget must be a whole number in AED.";
    } else if (parsed <= 0) {
      errors.budget = "Budget must be greater than 0 AED.";
    } else if (parsed > 1_000_000) {
      errors.budget = "Budget must not exceed 1,000,000 AED.";
    }
  }

  const trimmedCity = values.city.trim();
  if (!trimmedCity) {
    errors.city = "City is required.";
  } else if (trimmedCity.length < 2) {
    errors.city = "City must be at least 2 characters.";
  } else if (trimmedCity.length > 60) {
    errors.city = "City must not exceed 60 characters.";
  }

  return errors;
}

export function RequestForm({ onCreated }: RequestFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
    if (successMessage) {
      setSuccessMessage(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setSubmitError(null);
    setSuccessMessage(null);

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const created = await createRequest({
        title: values.title.trim(),
        category: values.category,
        budget: Number(values.budget.trim()),
        city: values.city.trim(),
      });

      setValues(INITIAL_VALUES);
      setSuccessMessage(
        `"${created.title}" has been posted. Service providers can now send quotes.`
      );
      onCreated(created);
    } catch (error) {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
        if (Object.keys(error.fieldErrors).length > 0) {
          setFieldErrors(error.fieldErrors);
        }
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="request-form-section"
      className="form-card"
      aria-labelledby="form-heading"
    >
      <div className="form-card-header">
        <h2 id="form-heading" className="form-heading">
          Request a Quote
        </h2>
        <p className="form-subtitle">
          Share what you need done and your estimated budget in AED.
        </p>
      </div>

      {successMessage && (
        <div className="alert alert-success" role="status">
          {successMessage}
        </div>
      )}

      {submitError && (
        <div className="alert alert-error" role="alert">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="quote-form">
        <div className="form-field">
          <label htmlFor="title" className="field-label">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={values.title}
            onChange={handleChange}
            placeholder="e.g. Repair leaking kitchen faucet"
            maxLength={120}
            aria-invalid={Boolean(fieldErrors.title)}
            aria-describedby={fieldErrors.title ? "title-error" : undefined}
            className={`field-input ${fieldErrors.title ? "field-input-error" : ""}`}
            disabled={submitting}
          />
          {fieldErrors.title && (
            <p id="title-error" className="field-error">
              {fieldErrors.title}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="category" className="field-label">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.category)}
            aria-describedby={
              fieldErrors.category ? "category-error" : undefined
            }
            className={`field-input ${fieldErrors.category ? "field-input-error" : ""}`}
            disabled={submitting}
          >
            <option value="">Select a category</option>
            {SERVICE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {fieldErrors.category && (
            <p id="category-error" className="field-error">
              {fieldErrors.category}
            </p>
          )}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="budget" className="field-label">
              Budget (AED)
            </label>
            <input
              id="budget"
              name="budget"
              type="number"
              inputMode="numeric"
              min={1}
              max={1000000}
              step={1}
              value={values.budget}
              onChange={handleChange}
              placeholder="e.g. 400"
              aria-invalid={Boolean(fieldErrors.budget)}
              aria-describedby={fieldErrors.budget ? "budget-error" : undefined}
              className={`field-input ${fieldErrors.budget ? "field-input-error" : ""}`}
              disabled={submitting}
            />
            {fieldErrors.budget && (
              <p id="budget-error" className="field-error">
                {fieldErrors.budget}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="city" className="field-label">
              City
            </label>
            <input
              id="city"
              name="city"
              type="text"
              value={values.city}
              onChange={handleChange}
              placeholder="e.g. Dubai"
              maxLength={60}
              aria-invalid={Boolean(fieldErrors.city)}
              aria-describedby={fieldErrors.city ? "city-error" : undefined}
              className={`field-input ${fieldErrors.city ? "field-input-error" : ""}`}
              disabled={submitting}
            />
            {fieldErrors.city && (
              <p id="city-error" className="field-error">
                {fieldErrors.city}
              </p>
            )}
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting && <span className="btn-spinner" aria-hidden="true" />}
          {submitting ? "Posting request..." : "Post Request"}
        </button>
      </form>
    </section>
  );
}
