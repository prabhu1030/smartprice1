import Link from "next/link";
import React from "react";
import { Badge } from "@/components/ui/Badge";
import { formatINR } from "@/lib/format";
import type { VariantComparisonItem } from "@/lib/types";

interface TrendingDealsProps {
  items: VariantComparisonItem[];
}

export function TrendingDeals({ items }: TrendingDealsProps) {
  return (
    <section
      id="trending"
      className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-gutter-lg">
        <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
          Trending Deals
        </h2>
        <span className="font-body text-body-sm text-on-surface-variant">
          Sample data across Amazon India, Flipkart, Myntra, Meesho &amp; AJIO
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {items.map(({ product, variant, lowestInStockOffer }) => (
          <Link
            key={variant.id}
            href={`/compare/${variant.id}`}
            className="group h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md shadow-card hover:border-primary hover:shadow-card-hover transition-all duration-state-change flex flex-row sm:flex-col gap-gutter-md sm:gap-gutter-sm"
          >
            <div className="w-24 h-24 sm:w-full sm:h-44 rounded-md bg-surface-container-low flex items-center justify-center overflow-hidden p-gutter-sm shrink-0">
              <img
                src={variant.imageUrl}
                alt={variant.imageAlt}
                className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-state-change"
              />
            </div>

            <div className="flex flex-col flex-1 min-w-0 gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                {product.name}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant line-clamp-1">
                {variant.label}
              </p>

              <div className="mt-auto pt-gutter-sm flex items-end justify-between gap-gutter-sm">
                <div>
                  {lowestInStockOffer ? (
                    <p className="font-title text-title-lg text-on-surface tabular-nums">
                      {formatINR(lowestInStockOffer.priceInr)}
                    </p>
                  ) : (
                    <p className="font-title text-title-md text-error">
                      Out of Stock
                    </p>
                  )}
                  <p className="font-label text-label-sm text-outline">
                    Sample price
                  </p>
                </div>
                {lowestInStockOffer && (
                  <Badge variant="lowest-price">Lowest price</Badge>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
