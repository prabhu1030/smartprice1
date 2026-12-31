"use client";

import { Heart, Trash2, X } from "lucide-react";
import Link from "next/link";
import React, { useEffect } from "react";
import { useWishlist } from "@/lib/context/WishlistContext";
import { MOCK_OFFER_SEEDS, getProductById, getVariantById } from "@/lib/data/products";
import { formatINR } from "@/lib/format";

export function WishlistDrawer() {
  const { savedVariantIds, isDrawerOpen, setDrawerOpen, removeFromWishlist } =
    useWishlist();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, setDrawerOpen]);

  if (!isDrawerOpen) return null;

  const savedItems = savedVariantIds
    .map((id) => {
      const variant = getVariantById(id);
      if (!variant) return null;
      const product = getProductById(variant.productId);
      if (!product) return null;
      const seeds = Object.values(MOCK_OFFER_SEEDS[variant.id] ?? {}).filter(
        (s) => s && s.inStock
      );
      const lowestInStock =
        seeds.length > 0 ? Math.min(...seeds.map((s) => s!.priceInr)) : null;
      return { product, variant, lowestInStock };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-background/30 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist variants"
      onClick={() => setDrawerOpen(false)}
    >
      <div
        className="w-full max-w-md bg-surface h-full shadow-2xl border-l border-outline-variant flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-16 px-gutter-lg border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <Heart className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="font-title text-title-lg text-on-surface">
              Wishlist ({savedItems.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-md flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface-variant">
            Saved locally in your browser. Exact variants are tracked individually.
          </p>

          {savedItems.length === 0 ? (
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg text-center flex flex-col items-center gap-gutter-sm mt-4">
              <Heart className="w-8 h-8 text-outline" aria-hidden="true" />
              <p className="font-title text-title-md text-on-surface">
                Your wishlist is empty
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Save exact product variants from any comparison page to track them here.
              </p>
              <Link
                href="/search"
                onClick={() => setDrawerOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:opacity-90"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            savedItems.map(({ product, variant, lowestInStock }) => (
              <article
                key={variant.id}
                className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md flex gap-gutter-md items-center"
              >
                <div className="w-16 h-16 rounded-md bg-surface-container-low p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src={variant.imageUrl}
                    alt={variant.imageAlt}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/compare/${variant.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className="font-title text-title-md text-on-surface hover:text-primary line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <p className="font-body text-body-sm text-on-surface-variant truncate">
                    {variant.label}
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    {lowestInStock !== null ? (
                      <span className="font-title text-title-md text-on-surface tabular-nums">
                        {formatINR(lowestInStock)}
                      </span>
                    ) : (
                      <span className="font-label text-label-sm text-error">
                        Out of Stock
                      </span>
                    )}
                    <span className="font-label text-label-sm text-outline">
                      Sample price
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(variant.id)}
                  aria-label={`Remove ${product.name} ${variant.label} from wishlist`}
                  className="p-2 rounded-md text-outline hover:text-error hover:bg-error-container/30 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
