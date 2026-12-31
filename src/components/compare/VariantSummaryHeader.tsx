"use client";

import { Bell, CheckCircle2, Heart } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/context/AuthContext";
import { useWishlist } from "@/lib/context/WishlistContext";
import { getCategoryLabel } from "@/lib/data/retailers";
import { formatINR } from "@/lib/format";
import type { Product, RetailerOffer, Variant } from "@/lib/types";

interface VariantSummaryHeaderProps {
  product: Product;
  variant: Variant;
  lowestInStockOffer: RetailerOffer | null;
}

const ALERTS_KEY_PREFIX = "smartprice_price_alerts_v1_";

export function VariantSummaryHeader({
  product,
  variant,
  lowestInStockOffer,
}: VariantSummaryHeaderProps) {
  const { user } = useAuth();
  const { isSaved, toggleWishlist } = useWishlist();
  const [alertOpen, setAlertOpen] = useState(false);
  const [targetPrice, setTargetPrice] = useState(
    lowestInStockOffer
      ? String(Math.max(100, Math.round(lowestInStockOffer.priceInr * 0.95)))
      : ""
  );
  const [savedAlertPrice, setSavedAlertPrice] = useState<number | null>(null);
  const [alertError, setAlertError] = useState<string | null>(null);
  const saved = isSaved(variant.id);

  const storageKey = `${ALERTS_KEY_PREFIX}${user?.id ?? "guest"}`;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, number>;
        setSavedAlertPrice(parsed[variant.id] ?? null);
      } else {
        setSavedAlertPrice(null);
      }
    } catch {
      setSavedAlertPrice(null);
    }
  }, [storageKey, variant.id]);

  const handleSaveAlert = (e: React.FormEvent) => {
    e.preventDefault();
    setAlertError(null);
    const num = Number(targetPrice);
    if (!Number.isFinite(num) || num <= 0) {
      setAlertError("Please enter a valid target price in INR.");
      return;
    }
    try {
      const raw = window.localStorage.getItem(storageKey);
      const parsed: Record<string, number> = raw ? JSON.parse(raw) : {};
      parsed[variant.id] = Math.round(num);
      window.localStorage.setItem(storageKey, JSON.stringify(parsed));
      setSavedAlertPrice(Math.round(num));
      setAlertOpen(false);
    } catch {
      setAlertError("Could not save alert in browser storage.");
    }
  };

  const handleRemoveAlert = () => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      const parsed: Record<string, number> = raw ? JSON.parse(raw) : {};
      delete parsed[variant.id];
      window.localStorage.setItem(storageKey, JSON.stringify(parsed));
      setSavedAlertPrice(null);
      setAlertOpen(false);
    } catch {
      // Ignore storage errors
    }
  };

  const specLine = Object.entries(variant.attributes)
    .map(([key, value]) => `${key}: ${value}`)
    .join(" · ");

  return (
    <section className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md md:p-gutter-lg shadow-card grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
      <div className="lg:col-span-3 h-48 md:h-52 rounded-md bg-surface-container-low p-gutter-md flex items-center justify-center">
        <img
          src={variant.imageUrl}
          alt={variant.imageAlt}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-label text-label-md text-primary uppercase tracking-wide">
            {getCategoryLabel(product.category)} · {product.brand}
          </span>
          <span className="font-mono text-mono-sm text-outline bg-surface-container px-2 py-0.5 rounded-sm">
            SKU: {variant.sku}
          </span>
        </div>

        <h1 className="font-headline text-headline-md md:text-headline-lg text-on-surface text-balance">
          {product.name} ({variant.label})
        </h1>

        <p className="font-body text-body-md text-on-surface-variant">
          Exact Variant — {specLine}
        </p>

        <p className="font-body text-body-sm text-outline">
          Offers below are matched strictly to this exact variant. Other storage sizes,
          colors, or shoe sizes are compared separately.
        </p>

        <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
          <Button
            variant="primary"
            size="lg"
            onClick={() => setAlertOpen((prev) => !prev)}
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            <span>
              {savedAlertPrice !== null
                ? `Alert: ${formatINR(savedAlertPrice)}`
                : "Set Price Alert"}
            </span>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => toggleWishlist(variant.id)}
          >
            <Heart
              className={`w-4 h-4 ${saved ? "fill-primary text-primary" : ""}`}
              aria-hidden="true"
            />
            <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
          </Button>
        </div>

        {alertOpen && (
          <form
            onSubmit={handleSaveAlert}
            className="rounded-md bg-primary-container/45 border border-primary/20 p-3 mt-1 flex flex-col gap-2"
          >
            <label
              htmlFor={`alert-input-${variant.id}`}
              className="font-label text-label-sm text-on-primary-container"
            >
              Demo local price alert (no email/SMS sent yet)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                id={`alert-input-${variant.id}`}
                type="number"
                min={1}
                step={1}
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder="Target price in ₹"
                className="flex-1 min-w-36 rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-body text-body-md text-on-surface tabular-nums focus:outline-none focus:border-primary"
              />
              <Button type="submit" variant="primary" size="sm">
                Save Alert
              </Button>
              {savedAlertPrice !== null && (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleRemoveAlert}
                >
                  Remove
                </Button>
              )}
            </div>
            {alertError && (
              <p className="font-body text-body-sm text-error">{alertError}</p>
            )}
          </form>
        )}
      </div>

      <div
        className={`lg:col-span-3 rounded-md p-gutter-md flex flex-col gap-gutter-xs border ${
          lowestInStockOffer
            ? "bg-lowest-price-container/40 border-lowest-price"
            : "bg-error-container/30 border-error/40"
        }`}
      >
        {lowestInStockOffer ? (
          <>
            <Badge variant="lowest-price-solid" className="self-start px-2.5 py-1">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lowest price</span>
            </Badge>
            <p className="font-headline text-headline-lg text-on-surface tabular-nums mt-1">
              {formatINR(lowestInStockOffer.priceInr)}
            </p>
            <p className="font-label text-label-sm text-on-surface-variant">
              Sample price · In Stock at {lowestInStockOffer.retailerName}
            </p>
          </>
        ) : (
          <>
            <Badge variant="out-of-stock" className="self-start">
              Currently Out of Stock
            </Badge>
            <p className="font-title text-title-lg text-on-surface mt-1">
              No in-stock offers
            </p>
            <p className="font-label text-label-sm text-on-surface-variant">
              Sample data · Check sibling variants below
            </p>
          </>
        )}
      </div>
    </section>
  );
}
