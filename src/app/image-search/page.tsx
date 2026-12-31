import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
import { ImageSearchResults } from "@/components/image-search/ImageSearchResults";
import { Header } from "@/components/layout/Header";

export default function ImageSearchPage() {
  return (
    <>
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to homepage</span>
          </Link>
        </div>

        <ImageSearchResults />
      </main>
    </>
  );
}
