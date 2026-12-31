import type { CategorySlug, Product, RetailerId, RetailerOffer, Variant } from "@/lib/types";

/**
 * Contract every Indian retailer adapter implements.
 * Stage 2 uses mock adapters backed by local sample data.
 * Later stages can swap in official, authenticated retailer API adapters
 * behind server-side routes without changing UI components.
 */
export interface RetailerAdapter {
  readonly retailerId: RetailerId;
  readonly displayName: string;
  readonly shortCode: string;
  readonly supportedCategories: CategorySlug[];
  readonly mode: "mock" | "live";

  /** Returns true when this retailer plausibly sells the given product. */
  supportsProduct(product: Product): boolean;

  /** Fetch offer(s) strictly for a single exact Variant. */
  getOfferForVariant(
    product: Product,
    variant: Variant
  ): Promise<RetailerOffer | null>;
}
