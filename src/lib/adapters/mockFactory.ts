import { MOCK_OFFER_SEEDS } from "@/lib/data/products";
import { RETAILERS } from "@/lib/data/retailers";
import type { Product, RetailerId, RetailerOffer, Variant } from "@/lib/types";
import type { RetailerAdapter } from "./types";

/**
 * Shared factory for mock retailer adapters.
 * Guarantees:
 * - Only retailers listed in `product.plausibleRetailers` return offers
 * - Offers are strictly bound to `variant.id`
 * - `affiliateUrl` stays null and `isAffiliateApproved` stays false
 * - `isSampleData` is always true
 */
export function createMockRetailerAdapter(retailerId: RetailerId): RetailerAdapter {
  const meta = RETAILERS[retailerId];

  return {
    retailerId: meta.id,
    displayName: meta.name,
    shortCode: meta.shortCode,
    supportedCategories: meta.supportedCategories,
    mode: "mock",

    supportsProduct(product: Product): boolean {
      return (
        meta.supportedCategories.includes(product.category) &&
        product.plausibleRetailers.includes(meta.id)
      );
    },

    async getOfferForVariant(
      product: Product,
      variant: Variant
    ): Promise<RetailerOffer | null> {
      if (variant.productId !== product.id) {
        return null;
      }
      if (!this.supportsProduct(product)) {
        return null;
      }
      const seed = MOCK_OFFER_SEEDS[variant.id]?.[meta.id];
      if (!seed) {
        return null;
      }

      return {
        id: `${variant.id}__${meta.id}`,
        variantId: variant.id,
        productId: product.id,
        retailerId: meta.id,
        retailerName: meta.name,
        retailerShortCode: meta.shortCode,
        priceInr: seed.priceInr,
        mrpInr: variant.mrpInr,
        inStock: seed.inStock,
        deliveryText: seed.deliveryText,
        sellerNote: seed.sellerNote,
        updatedMinutesAgo: seed.updatedMinutesAgo,
        // Never invent affiliate links. Visit Store stays disabled until approved.
        affiliateUrl: null,
        isAffiliateApproved: false,
        isSampleData: true,
        dataSource: "mock-adapter",
      };
    },
  };
}
