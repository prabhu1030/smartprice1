import Link from "next/link";
import React from "react";
import { Badge } from "@/components/ui/Badge";
import { SpecChip } from "@/components/ui/Chip";
import { formatINR } from "@/lib/format";
import type { VariantComparisonItem } from "@/lib/types";

interface ProductVariantCardProps {
  item: VariantComparisonItem;
  isTopLowest?: boolean;
}

export function ProductVariantCard({
  item,
  isTopLowest = false,
}: ProductVariantCardProps) {
  const { product, variant, offers, lowestInStockOffer } = item;
  const storeCount = offers.length;

  return (
    <article className="h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md shadow-card hover:shadow-card-hover hover:border-primary/40 transition-all duration-state-change flex flex-col gap-gutter-md">
      <div className="flex gap-gutter-md">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-md bg-surface-container-low p-2 flex items-center justify-center shrink-0">
          <img
            src={variant.imageUrl}
            alt={variant.imageAlt}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-title text-title-md text-on-surface leading-snug">
              {product.name}
            </h3>
            {isTopLowest && lowestInStockOffer && (
              <Badge variant="lowest-price">Lowest price</Badge>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 mt-0.5">
            {variant.specChips.map((chip) => (
              <SpecChip key={chip}>{chip}</SpecChip>
            ))}
          </div>

          <div className="mt-auto pt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            {lowestInStockOffer ? (
              <span className="font-title text-title-lg text-on-surface tabular-nums">
                {formatINR(lowestInStockOffer.priceInr)}
              </span>
            ) : (
              <span className="font-title text-title-md text-error">
                Out of Stock
              </span>
            )}
            <span className="font-label text-label-sm text-outline">
              Sample price
            </span>
          </div>
        </div>
      </div>

      <footer className="mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
        <span className="font-body text-body-sm text-on-surface-variant">
          {storeCount} Indian {storeCount === 1 ? "store" : "stores"} checked · Exact variant
        </span>
        <Link
          href={`/compare/${variant.id}`}
          className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:opacity-90 transition-opacity duration-state-change shrink-0"
        >
          Compare {storeCount} {storeCount === 1 ? "Store" : "Stores"}
        </Link>
      </footer>
    </article>
  );
}
