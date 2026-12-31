"use client";

import { ArrowUpDown, SlidersHorizontal, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { FilterSidebar } from "@/components/search/FilterSidebar";
import { ProductVariantCard } from "@/components/search/ProductVariantCard";
import {
  SearchEmptyState,
  SearchErrorState,
  SearchLoadingSkeleton,
} from "@/components/search/SearchStates";
import { FilterChip } from "@/components/ui/Chip";
import { SearchBar } from "@/components/ui/SearchBar";
import { searchVariants } from "@/lib/adapters/registry";
import { getAllBrands } from "@/lib/data/products";
import { CATEGORIES, getCategoryLabel } from "@/lib/data/retailers";
import type { CategorySlug, SearchFilters, VariantComparisonItem } from "@/lib/types";

type PreviewState = "results" | "loading" | "empty" | "error";

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.slug));

export function SearchPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allBrands = getAllBrands();

  const initialQuery = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category");
  const initialCategories: CategorySlug[] =
    categoryParam && VALID_CATEGORIES.has(categoryParam)
      ? [categoryParam as CategorySlug]
      : [];

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] =
    useState<CategorySlug[]>(initialCategories);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] =
    useState<NonNullable<SearchFilters["sort"]>>("lowest-price");

  const [items, setItems] = useState<VariantComparisonItem[]>([]);
  const [status, setStatus] = useState<PreviewState>("loading");
  const [manualOverride, setManualOverride] = useState<PreviewState | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query/category changes
  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    const cat = searchParams.get("category");
    setSelectedCategories(
      cat && VALID_CATEGORIES.has(cat) ? [cat as CategorySlug] : []
    );
  }, [searchParams]);

  const runSearch = useCallback(async () => {
    setStatus("loading");
    setManualOverride(null);
    try {
      const results = await searchVariants({
        query,
        categories: selectedCategories,
        brands: selectedBrands,
        inStockOnly,
        sort,
      });
      setItems(results);
      setStatus(results.length === 0 ? "empty" : "results");
    } catch {
      setStatus("error");
    }
  }, [query, selectedCategories, selectedBrands, inStockOnly, sort]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void runSearch();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [runSearch]);

  const handleToggleCategory = (cat: CategorySlug) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleToggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleResetAll = () => {
    setQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setInStockOnly(false);
    setManualOverride(null);
    router.push("/search");
  };

  const handleSearchSubmit = (nextQuery: string) => {
    setQuery(nextQuery);
    const qs = nextQuery ? `?q=${encodeURIComponent(nextQuery)}` : "";
    router.push(`/search${qs}`);
  };

  const activeView: PreviewState = manualOverride ?? status;
  const headingText = query.trim()
    ? `Results for "${query.trim()}"`
    : selectedCategories.length === 1
    ? getCategoryLabel(selectedCategories[0])
    : "All Sample Products";

  return (
    <>
      <Header showInlineSearch searchQuery={query} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl">
        {/* Mobile & tablet search input */}
        <div className="lg:hidden mb-gutter-md">
          <SearchBar
            variant="compact"
            defaultValue={query}
            placeholder="Search smartphones, shoes, laptops..."
            onSearchSubmit={handleSearchSubmit}
          />
        </div>

        {/* Mobile filter/sort chips */}
        <div className="flex lg:hidden items-center gap-gutter-sm overflow-x-auto pb-2 mb-gutter-md">
          <FilterChip
            active={mobileFiltersOpen}
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Filters
              {selectedCategories.length + selectedBrands.length + (inStockOnly ? 1 : 0) > 0
                ? ` (${selectedCategories.length + selectedBrands.length + (inStockOnly ? 1 : 0)})`
                : ""}
            </span>
          </FilterChip>

          {selectedCategories.map((cat) => (
            <FilterChip
              key={cat}
              active
              onClick={() => handleToggleCategory(cat)}
            >
              <span>{getCategoryLabel(cat)}</span>
              <X className="w-3 h-3" aria-hidden="true" />
            </FilterChip>
          ))}

          {selectedBrands.map((brand) => (
            <FilterChip
              key={brand}
              active
              onClick={() => handleToggleBrand(brand)}
            >
              <span>{brand}</span>
              <X className="w-3 h-3" aria-hidden="true" />
            </FilterChip>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Desktop Sidebar / Mobile Collapsible Panel */}
          <div
            className={`lg:col-span-3 ${
              mobileFiltersOpen ? "block" : "hidden lg:block"
            }`}
          >
            <FilterSidebar
              allBrands={allBrands}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              inStockOnly={inStockOnly}
              onToggleCategory={handleToggleCategory}
              onToggleBrand={handleToggleBrand}
              onToggleInStock={() => setInStockOnly((p) => !p)}
              onReset={handleResetAll}
            />
          </div>

          {/* Results Column */}
          <section className="lg:col-span-9 flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div>
                <h1 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                  {headingText}
                </h1>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {activeView === "loading"
                    ? "Checking mock retailer adapters..."
                    : activeView === "results"
                    ? `Showing ${items.length} exact ${
                        items.length === 1 ? "variant" : "variants"
                      } · Sample data`
                    : activeView === "empty"
                    ? "0 matching exact variants"
                    : "Adapter fetch error preview"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                {/* State Preview Switcher (mirrors Stitch reference) */}
                <div
                  className="inline-flex flex-wrap items-center rounded-full bg-surface-container-low border border-outline-variant p-1 gap-1"
                  role="tablist"
                  aria-label="Preview view state"
                >
                  {(
                    [
                      { key: "results", label: "Results" },
                      { key: "loading", label: "Loading" },
                      { key: "empty", label: "No Results" },
                      { key: "error", label: "Error" },
                    ] as const
                  ).map(({ key, label }) => {
                    const isActive = activeView === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() =>
                          setManualOverride(key === status ? null : key)
                        }
                        className={`px-3 py-1 rounded-full font-label text-label-md transition-colors duration-state-change ${
                          isActive
                            ? "bg-primary text-on-primary"
                            : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Sort Select */}
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-container-lowest border border-outline-variant font-label text-label-md text-on-surface">
                  <ArrowUpDown className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <select
                    aria-label="Sort search results"
                    value={sort}
                    onChange={(e) =>
                      setSort(e.target.value as NonNullable<SearchFilters["sort"]>)
                    }
                    className="bg-transparent border-0 focus:outline-none font-label text-label-md text-on-surface cursor-pointer pr-1"
                  >
                    <option value="lowest-price">Sort: Lowest Price</option>
                    <option value="highest-price">Sort: Highest Price</option>
                    <option value="discount">Sort: Biggest Discount</option>
                    <option value="name">Sort: Product Name</option>
                  </select>
                </label>
              </div>
            </div>

            {activeView === "loading" && <SearchLoadingSkeleton />}

            {activeView === "empty" && (
              <SearchEmptyState onClear={handleResetAll} />
            )}

            {activeView === "error" && (
              <SearchErrorState
                onRetry={() => {
                  setManualOverride(null);
                  void runSearch();
                }}
              />
            )}

            {activeView === "results" && items.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                {items.map((item, idx) => (
                  <ProductVariantCard
                    key={item.variant.id}
                    item={item}
                    isTopLowest={sort === "lowest-price" && idx === 0}
                  />
                ))}
              </div>
            )}

            {activeView === "results" && items.length === 0 && (
              <SearchEmptyState onClear={handleResetAll} />
            )}
          </section>
        </div>
      </main>
    </>
  );
}
