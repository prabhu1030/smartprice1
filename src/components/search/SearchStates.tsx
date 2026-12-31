import { CloudOff, SearchX } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/Button";

export function SearchLoadingSkeleton() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg"
      aria-busy="true"
      aria-label="Loading search results"
    >
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-gutter-md animate-pulse"
        >
          <div className="flex gap-gutter-md">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-md bg-surface-container shrink-0" />
            <div className="flex-1 flex flex-col gap-gutter-sm">
              <div className="h-5 w-3/4 rounded bg-surface-container" />
              <div className="flex gap-1.5">
                <div className="h-5 w-14 rounded-sm bg-surface-container" />
                <div className="h-5 w-14 rounded-sm bg-surface-container" />
                <div className="h-5 w-12 rounded-sm bg-surface-container" />
              </div>
              <div className="h-6 w-1/3 rounded bg-surface-container mt-auto" />
            </div>
          </div>
          <div className="h-10 w-full rounded-md bg-surface-container" />
        </div>
      ))}
    </div>
  );
}

export function SearchEmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
      <div className="w-14 h-14 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-outline">
        <SearchX className="w-7 h-7" aria-hidden="true" />
      </div>
      <h2 className="font-headline text-headline-sm text-on-surface">
        No matching variants found
      </h2>
      <p className="font-body text-body-md text-on-surface-variant max-w-md">
        We could not find exact product variants matching your search and active filters.
        Try clearing filters or searching a broader model name.
      </p>
      <Button variant="primary" size="lg" onClick={onClear}>
        Clear All Filters
      </Button>
    </div>
  );
}

export function SearchErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="rounded-lg bg-error-container/35 border border-error/30 p-gutter-xl text-center flex flex-col items-center gap-gutter-md"
    >
      <div className="w-14 h-14 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
        <CloudOff className="w-7 h-7" aria-hidden="true" />
      </div>
      <h2 className="font-headline text-headline-sm text-on-surface">
        Unable to fetch comparison results
      </h2>
      <p className="font-body text-body-md text-on-surface-variant max-w-md">
        A temporary issue interrupted the mock retailer adapters. Please retry your search.
      </p>
      <Button variant="primary" size="lg" onClick={onRetry}>
        Retry Search
      </Button>
    </div>
  );
}
