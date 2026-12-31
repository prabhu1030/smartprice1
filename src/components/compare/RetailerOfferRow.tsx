import { Lock } from "lucide-react";
import React from "react";
import { Badge } from "@/components/ui/Badge";
import { formatINR, formatUpdatedAgo } from "@/lib/format";
import { canVisitStore, getDiscountPercent } from "@/lib/offers";
import type { RetailerOffer } from "@/lib/types";

interface RetailerOfferRowProps {
  offer: RetailerOffer;
  isLowestInStock: boolean;
}

export function RetailerOfferRow({
  offer,
  isLowestInStock,
}: RetailerOfferRowProps) {
  const discount = getDiscountPercent(offer.priceInr, offer.mrpInr);
  const linkEnabled = canVisitStore(offer);

  return (
    <article
      className={`rounded-lg p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md transition-shadow duration-state-change ${
        isLowestInStock
          ? "bg-lowest-price-container/25 border-2 border-lowest-price shadow-card"
          : offer.inStock
          ? "bg-surface-container-lowest border border-outline-variant shadow-card"
          : "bg-surface-container-low border border-outline-variant opacity-90"
      }`}
    >
      <div className="flex items-center gap-gutter-md min-w-0">
        <div
          className={`w-12 h-12 rounded-md border flex items-center justify-center font-title text-title-md shrink-0 ${
            isLowestInStock
              ? "bg-surface-container-lowest border-lowest-price/30 text-primary"
              : offer.inStock
              ? "bg-surface-container-low border-outline-variant text-on-surface"
              : "bg-surface-container-lowest border-outline-variant text-on-surface-variant"
          }`}
        >
          {offer.retailerShortCode}
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface">
              {offer.retailerName}
            </h3>
            {isLowestInStock && (
              <Badge variant="lowest-price-solid">Lowest price</Badge>
            )}
            {offer.inStock ? (
              <Badge variant="stock">In Stock</Badge>
            ) : (
              <Badge variant="out-of-stock">Out of Stock</Badge>
            )}
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            {offer.deliveryText} · {formatUpdatedAgo(offer.updatedMinutesAgo)}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-gutter-md sm:gap-gutter-lg shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant">
        <div className="text-left sm:text-right">
          <div className="flex items-baseline sm:justify-end gap-2 flex-wrap">
            <span
              className={`font-headline text-headline-sm tabular-nums ${
                offer.inStock ? "text-on-surface" : "text-on-surface-variant"
              }`}
            >
              {formatINR(offer.priceInr)}
            </span>
            {offer.mrpInr > offer.priceInr && (
              <span className="font-body text-body-sm text-outline line-through tabular-nums">
                {formatINR(offer.mrpInr)}
              </span>
            )}
            {offer.inStock && discount > 0 && (
              <span className="font-label text-label-md text-primary tabular-nums">
                {discount}% off
              </span>
            )}
          </div>
          <p className="font-label text-label-sm text-outline">Sample price</p>
        </div>

        <div className="flex flex-col items-end gap-1">
          {linkEnabled && offer.affiliateUrl ? (
            <a
              href={offer.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Visit Store
            </a>
          ) : (
            <button
              type="button"
              disabled
              title={
                offer.inStock
                  ? "Disabled until a real, approved affiliate link exists."
                  : "Currently out of stock and no approved affiliate link exists."
              }
              aria-describedby={`${offer.id}-link-note`}
              className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-2.5 rounded-md bg-surface-container-high text-on-surface-variant font-label text-label-md cursor-not-allowed"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Visit Store</span>
            </button>
          )}
          {!linkEnabled && (
            <span
              id={`${offer.id}-link-note`}
              className="font-label text-[11px] text-outline"
            >
              Affiliate link pending approval
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
