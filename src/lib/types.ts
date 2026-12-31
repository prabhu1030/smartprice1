export type RetailerId = "amazon" | "flipkart" | "myntra" | "meesho" | "ajio";

export type CategorySlug =
  | "smartphones"
  | "electronics"
  | "fashion"
  | "shoes"
  | "home-appliances"
  | "accessories";

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  description: string;
}

export interface RetailerMeta {
  id: RetailerId;
  name: string;
  shortCode: string;
  supportedCategories: CategorySlug[];
  deliveryNoteDefault: string;
}

export interface PriceHistoryPoint {
  label: string;
  priceInr: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  description: string;
  /** Retailers that plausibly carry this exact product */
  plausibleRetailers: RetailerId[];
  isTrending?: boolean;
  isRecentlySearched?: boolean;
  /** Visual search mock tags used for clearly marked mock matches */
  imageSearchGroup?: "shoes" | "smartphones" | "audio" | "laptops";
  imageSearchConfidence?: number;
}

export interface Variant {
  id: string;
  productId: string;
  sku: string;
  /** Human-readable label that uniquely identifies this variant */
  label: string;
  /** Concise chips shown on search cards (e.g. "6 GB RAM", "128 GB", "Black") */
  specChips: string[];
  /** Key-value attributes strictly distinguishing variants */
  attributes: Record<string, string>;
  imageUrl: string;
  imageAlt: string;
  mrpInr: number;
  priceHistory90d: PriceHistoryPoint[];
  avg90dInr: number;
  isTrending?: boolean;
  isRecentlySearched?: boolean;
}

export interface RetailerOffer {
  id: string;
  /** Strictly tied to a single Variant; never merged across variants */
  variantId: string;
  productId: string;
  retailerId: RetailerId;
  retailerName: string;
  retailerShortCode: string;
  priceInr: number;
  mrpInr: number;
  inStock: boolean;
  deliveryText: string;
  sellerNote?: string;
  updatedMinutesAgo: number;
  /** Stays null until a real, approved affiliate link exists */
  affiliateUrl: string | null;
  /** Must be true AND affiliateUrl must be non-null to enable Visit Store */
  isAffiliateApproved: boolean;
  /** Always true for Stage 1 & 2 sample data */
  isSampleData: true;
  dataSource: "mock-adapter";
}

export interface VariantComparisonItem {
  product: Product;
  variant: Variant;
  offers: RetailerOffer[];
  lowestInStockOffer: RetailerOffer | null;
  checkedRetailers: RetailerId[];
  errors: RetailerAdapterError[];
}

export interface RetailerAdapterError {
  retailerId: RetailerId;
  message: string;
}

export interface SearchFilters {
  query?: string;
  categories?: CategorySlug[];
  brands?: string[];
  inStockOnly?: boolean;
  sort?: "lowest-price" | "highest-price" | "discount" | "name";
}

export interface MockImageMatch {
  product: Product;
  variant: Variant;
  confidencePercent: number;
  lowestInStockPriceInr: number | null;
}
