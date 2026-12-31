import React, { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { SearchPageClient } from "@/components/search/SearchPageClient";
import { SearchLoadingSkeleton } from "@/components/search/SearchStates";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header showInlineSearch />
          <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl">
            <SearchLoadingSkeleton />
          </main>
        </>
      }
    >
      <SearchPageClient />
    </Suspense>
  );
}
