import Link from "next/link";
import React from "react";
import { formatINR } from "@/lib/format";
import type { VariantComparisonItem } from "@/lib/types";

interface RecentlySearchedProps {
  items: VariantComparisonItem[];
}

export function RecentlySearched({ items }: RecentlySearchedProps) {
  return (
    <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl pt-gutter-md pb-section">
      <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface mb-gutter-lg">
        Recently Searched
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        {items.map(({ product, variant, lowestInStockOffer }) => (
          <Link
            key={variant.id}
            href={`/compare/${variant.id}`}
            className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md hover:border-primary hover:bg-surface-container-lowest hover:shadow-card transition-all duration-state-change flex items-center gap-gutter-md"
          >
            <div className="w-14 h-14 rounded-md bg-surface-container-lowest p-1.5 border border-outline-variant flex items-center justify-center shrink-0">
              <img
                src={variant.imageUrl}
                alt={variant.imageAlt}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-title text-title-md text-on-surface truncate">
                {product.name} ({variant.attributes.Storage || variant.attributes.Size || variant.label})
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {lowestInStockOffer
                  ? `From ${formatINR(lowestInStockOffer.priceInr)} · Sample price`
                  : "Out of stock · Sample data"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
