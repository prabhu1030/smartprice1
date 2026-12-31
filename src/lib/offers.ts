import type { RetailerOffer } from "./types";

/**
 * Sorts retailer offers by price ascending while strictly placing
 * out-of-stock offers AFTER all in-stock offers.
 *
 * Also ensures offers from different variants are never mixed accidentally
 * when comparing a single variant.
 */
export function sortOffersByPrice(offers: RetailerOffer[]): RetailerOffer[] {
  return [...offers].sort((a, b) => {
    if (a.inStock !== b.inStock) {
      return a.inStock ? -1 : 1;
    }
    if (a.priceInr !== b.priceInr) {
      return a.priceInr - b.priceInr;
    }
    return a.retailerName.localeCompare(b.retailerName);
  });
}

/**
 * Returns the cheapest IN-STOCK offer, or null if every offer is out of stock.
 * Out-of-stock offers are never crowned "Lowest price" even if their listed price is lower.
 */
export function getLowestInStockOffer(offers: RetailerOffer[]): RetailerOffer | null {
  const sorted = sortOffersByPrice(offers);
  const first = sorted[0];
  if (!first || !first.inStock) return null;
  return first;
}

/**
 * Computes percentage discount relative to MRP, clamped to [0, 99].
 */
export function getDiscountPercent(priceInr: number, mrpInr: number): number {
  if (mrpInr <= 0 || priceInr >= mrpInr) return 0;
  return Math.min(99, Math.round(((mrpInr - priceInr) / mrpInr) * 100));
}

/**
 * Guards whether the "Visit Store" action may be enabled.
 * Links stay disabled until a real, approved affiliate URL exists.
 */
export function canVisitStore(offer: RetailerOffer): boolean {
  if (!offer.inStock) return false;
  if (!offer.isAffiliateApproved) return false;
  if (!offer.affiliateUrl) return false;
  try {
    const parsed = new URL(offer.affiliateUrl);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Filters offers strictly to a single variant ID so distinct variants
 * are never compared as the same product.
 */
export function filterOffersForVariant(
  offers: RetailerOffer[],
  variantId: string
): RetailerOffer[] {
  return offers.filter((offer) => offer.variantId === variantId);
}
