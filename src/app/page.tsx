import Link from "next/link";
import React from "react";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ImageUploadDropzone } from "@/components/home/ImageUploadDropzone";
import { RecentlySearched } from "@/components/home/RecentlySearched";
import { TrendingDeals } from "@/components/home/TrendingDeals";
import { Header } from "@/components/layout/Header";
import { SearchBar } from "@/components/ui/SearchBar";
import {
  getRecentlySearchedComparisons,
  getTrendingComparisons,
} from "@/lib/adapters/registry";

export default async function HomePage() {
  const [trendingItems, recentItems] = await Promise.all([
    getTrendingComparisons(),
    getRecentlySearchedComparisons(),
  ]);

  return (
    <>
      <Header showNavLinks />

      <main className="flex-1">
        {/* Hero Search & Photo Upload */}
        <section className="max-w-5xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-xl md:pt-section pb-gutter-xl text-center">
          <div className="flex flex-col items-center gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance max-w-2xl">
              Find the Best Price. Shop Smarter.
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-xl">
              Compare prices across India&apos;s top shopping platforms in seconds.
            </p>
          </div>

          <div className="mt-gutter-lg md:mt-gutter-xl max-w-3xl mx-auto">
            <SearchBar
              variant="hero"
              placeholder="Search smartphones, laptops, shoes..."
            />
          </div>

          <div className="mt-gutter-lg max-w-3xl mx-auto">
            <ImageUploadDropzone />
          </div>

          <nav
            aria-label="Quick access links"
            className="mt-gutter-lg max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-2"
          >
            {[
              { label: "Search & Filters", href: "/search" },
              { label: "Image Search (Mock)", href: "/image-search" },
              { label: "iPhone 15 · 128 GB", href: "/compare/var-iphone-15-128-blk" },
              { label: "Pegasus 41 · UK 9", href: "/compare/var-pegasus-41-uk9-ind" },
              { label: "Pegasus 41 · UK 10", href: "/compare/var-pegasus-41-uk10-ind" },
              { label: "Login", href: "/login" },
              { label: "Register", href: "/register" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface-variant hover:border-primary hover:text-primary hover:bg-primary-container/30 transition-colors duration-state-change"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </section>

        <CategoryGrid />

        <TrendingDeals items={trendingItems} />

        <RecentlySearched items={recentItems} />
      </main>
    </>
  );
}
