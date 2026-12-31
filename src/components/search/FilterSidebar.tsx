"use client";

import React from "react";
import { CATEGORIES } from "@/lib/data/retailers";
import type { CategorySlug } from "@/lib/types";

interface FilterSidebarProps {
  allBrands: string[];
  selectedCategories: CategorySlug[];
  selectedBrands: string[];
  inStockOnly: boolean;
  onToggleCategory: (category: CategorySlug) => void;
  onToggleBrand: (brand: string) => void;
  onToggleInStock: () => void;
  onReset: () => void;
}

export function FilterSidebar({
  allBrands,
  selectedCategories,
  selectedBrands,
  inStockOnly,
  onToggleCategory,
  onToggleBrand,
  onToggleInStock,
  onReset,
}: FilterSidebarProps) {
  const hasFilters =
    selectedCategories.length > 0 || selectedBrands.length > 0 || inStockOnly;

  return (
    <aside className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg shadow-card flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between">
        <h2 className="font-title text-title-lg text-on-surface">Filters</h2>
        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="font-label text-label-md text-primary hover:underline"
          >
            Reset all
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-label text-label-lg text-on-surface">Category</h3>
        {CATEGORIES.map((category) => {
          const checked = selectedCategories.includes(category.slug);
          return (
            <label
              key={category.slug}
              className={`flex items-center gap-gutter-sm font-body text-body-md cursor-pointer ${
                checked ? "text-on-surface font-medium" : "text-on-surface-variant"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleCategory(category.slug)}
                className="w-4 h-4 rounded border-outline accent-primary focus:ring-primary"
              />
              <span>{category.label}</span>
            </label>
          );
        })}
      </div>

      {/* Brand Filter */}
      <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
        <h3 className="font-label text-label-lg text-on-surface">Brand</h3>
        {allBrands.map((brand) => {
          const checked = selectedBrands.includes(brand);
          return (
            <label
              key={brand}
              className={`flex items-center gap-gutter-sm font-body text-body-md cursor-pointer ${
                checked ? "text-on-surface font-medium" : "text-on-surface-variant"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleBrand(brand)}
                className="w-4 h-4 rounded border-outline accent-primary focus:ring-primary"
              />
              <span>{brand}</span>
            </label>
          );
        })}
      </div>

      {/* Availability Filter */}
      <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
        <h3 className="font-label text-label-lg text-on-surface">Availability</h3>
        <label
          className={`flex items-center gap-gutter-sm font-body text-body-md cursor-pointer ${
            inStockOnly ? "text-on-surface font-medium" : "text-on-surface-variant"
          }`}
        >
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onToggleInStock}
            className="w-4 h-4 rounded border-outline accent-primary focus:ring-primary"
          />
          <span>In-stock offers only</span>
        </label>
      </div>
    </aside>
  );
}
