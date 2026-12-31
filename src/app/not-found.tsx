import { SearchX } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Header } from "@/components/layout/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 max-w-2xl mx-auto px-gutter-md py-section text-center flex flex-col items-center justify-center gap-gutter-md">
        <div className="w-16 h-16 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-outline">
          <SearchX className="w-8 h-8" aria-hidden="true" />
        </div>
        <h1 className="font-headline text-headline-md text-on-surface">
          Variant or page not found
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          We couldn&apos;t find the exact product variant you requested. Search our sample catalog to compare prices.
        </p>
        <Link
          href="/search"
          className="px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
        >
          Browse Sample Catalog
        </Link>
      </main>
    </>
  );
}
