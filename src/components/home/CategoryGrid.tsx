import {
  Footprints,
  Headphones,
  Home,
  Laptop,
  Shirt,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { CATEGORIES } from "@/lib/data/retailers";
import type { CategorySlug } from "@/lib/types";

const ICONS: Record<CategorySlug, React.ComponentType<{ className?: string }>> = {
  smartphones: Smartphone,
  electronics: Laptop,
  fashion: Shirt,
  shoes: Footprints,
  "home-appliances": Home,
  accessories: Headphones,
};

export function CategoryGrid() {
  return (
    <section
      id="categories"
      className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl"
    >
      <div className="flex items-center justify-between mb-gutter-lg">
        <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
          Browse Categories
        </h2>
        <span className="font-body text-body-sm text-on-surface-variant">
          {CATEGORIES.length} popular categories
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-gutter-md items-stretch">
        {CATEGORIES.map((category) => {
          const Icon = ICONS[category.slug];
          return (
            <Link
              key={category.slug}
              href={`/search?category=${category.slug}`}
              className="h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md shadow-card hover:border-primary hover:shadow-card-hover transition-all duration-state-change flex flex-row md:flex-col items-center justify-start md:justify-center text-left md:text-center gap-gutter-sm"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
              </div>
              <span className="font-title text-body-md md:text-title-md text-on-surface leading-snug">
                {category.label}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
