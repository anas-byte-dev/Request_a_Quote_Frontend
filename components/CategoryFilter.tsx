"use client";

import React from "react";
import { SERVICE_CATEGORIES } from "../lib/constants";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  disabled?: boolean;
}

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  disabled = false,
}: CategoryFilterProps) {
  const options = ["All", ...SERVICE_CATEGORIES];

  return (
    <div className="filter-bar" role="group" aria-label="Filter requests by category">
      <span className="filter-label">Category</span>
      <div className="filter-chips">
        {options.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              disabled={disabled}
              className={`filter-chip ${isActive ? "filter-chip-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
