import {
  SAMPLE_PRODUCTS,
  SAMPLE_VARIANTS,
  getProductById,
  getVariantById,
} from "@/lib/data/products";
import {
  filterOffersForVariant,
  getDiscountPercent,
  getLowestInStockOffer,
  sortOffersByPrice,
} from "@/lib/offers";
import type {
  MockImageMatch,
  Product,
  RetailerAdapterError,
  RetailerId,
  RetailerOffer,
  SearchFilters,
  Variant,
  VariantComparisonItem,
} from "@/lib/types";
import { ajioAdapter } from "./ajio";
import { amazonAdapter } from "./amazon";
import { flipkartAdapter } from "./flipkart";
import { meeshoAdapter } from "./meesho";
import { myntraAdapter } from "./myntra";
import type { RetailerAdapter } from "./types";

export const RETAILER_ADAPTERS: RetailerAdapter[] = [
  amazonAdapter,
  flipkartAdapter,
  myntraAdapter,
  meeshoAdapter,
  ajioAdapter,
];

export function getPlausibleAdapters(
  product: Product,
  adapters: RetailerAdapter[] = RETAILER_ADAPTERS
): RetailerAdapter[] {
  return adapters.filter((adapter) => adapter.supportsProduct(product));
}

/**
 * Fetches offers strictly for one exact Variant across only the retailers
 * that plausibly sell its parent product.
 */
export async function compareVariant(
  variantId: string,
  adapters: RetailerAdapter[] = RETAILER_ADAPTERS
): Promise<VariantComparisonItem | null> {
  const variant = getVariantById(variantId);
  if (!variant) return null;
  const product = getProductById(variant.productId);
  if (!product) return null;

  return compareProductVariant(product, variant, adapters);
}

export async function compareProductVariant(
  product: Product,
  variant: Variant,
  adapters: RetailerAdapter[] = RETAILER_ADAPTERS
): Promise<VariantComparisonItem> {
  const plausible = getPlausibleAdapters(product, adapters);
  const errors: RetailerAdapterError[] = [];
  const collected: RetailerOffer[] = [];

  const results = await Promise.allSettled(
    plausible.map((adapter) => adapter.getOfferForVariant(product, variant))
  );

  results.forEach((result, idx) => {
    const adapter = plausible[idx];
    if (result.status === "fulfilled") {
      if (result.value) {
        collected.push(result.value);
      }
    } else {
      errors.push({
        retailerId: adapter.retailerId,
        message: `${adapter.displayName} mock adapter failed to respond.`,
      });
    }
  });

  // Defensive variant isolation + strict price/stock sorting
  const strictOffers = sortOffersByPrice(
    filterOffersForVariant(collected, variant.id)
  );
  const lowestInStockOffer = getLowestInStockOffer(strictOffers);

  return {
    product,
    variant,
    offers: strictOffers,
    lowestInStockOffer,
    checkedRetailers: plausible.map((a) => a.retailerId as RetailerId),
    errors,
  };
}

export async function getTrendingComparisons(): Promise<VariantComparisonItem[]> {
  const trending = SAMPLE_VARIANTS.filter((v) => v.isTrending);
  const items = await Promise.all(
    trending.map((v) => {
      const p = getProductById(v.productId);
      return p ? compareProductVariant(p, v) : null;
    })
  );
  return items.filter((item): item is VariantComparisonItem => item !== null);
}

export async function getRecentlySearchedComparisons(): Promise<VariantComparisonItem[]> {
  const recent = SAMPLE_VARIANTS.filter((v) => v.isRecentlySearched);
  const items = await Promise.all(
    recent.map((v) => {
      const p = getProductById(v.productId);
      return p ? compareProductVariant(p, v) : null;
    })
  );
  return items.filter((item): item is VariantComparisonItem => item !== null);
}

export async function searchVariants(
  filters: SearchFilters = {}
): Promise<VariantComparisonItem[]> {
  const query = (filters.query ?? "").trim().toLowerCase();
  const categories = filters.categories ?? [];
  const brands = filters.brands ?? [];

  const matched = SAMPLE_VARIANTS.filter((variant) => {
    const product = getProductById(variant.productId);
    if (!product) return false;

    if (categories.length > 0 && !categories.includes(product.category)) {
      return false;
    }

    if (brands.length > 0 && !brands.includes(product.brand)) {
      return false;
    }

    if (query) {
      const haystack = [
        product.name,
        product.brand,
        product.category,
        product.description,
        variant.label,
        variant.sku,
        ...variant.specChips,
        ...Object.values(variant.attributes),
      ]
        .join(" ")
        .toLowerCase();

      // Match every query token for better recall ("5G Smartphones" matches "smartphones" or "5g")
      const tokens = query.split(/\s+/).filter(Boolean);
      const matchesAll = tokens.every((tok) => haystack.includes(tok));
      if (!matchesAll) return false;
    }

    return true;
  });

  const comparisons = await Promise.all(
    matched.map((variant) => {
      const product = getProductById(variant.productId)!;
      return compareProductVariant(product, variant);
    })
  );

  const filteredByStock = filters.inStockOnly
    ? comparisons.filter((item) => item.lowestInStockOffer !== null)
    : comparisons;

  const sort = filters.sort ?? "lowest-price";
  return [...filteredByStock].sort((a, b) => {
    const priceA = a.lowestInStockOffer?.priceInr ?? Number.POSITIVE_INFINITY;
    const priceB = b.lowestInStockOffer?.priceInr ?? Number.POSITIVE_INFINITY;

    if (sort === "lowest-price") {
      return priceA - priceB;
    }
    if (sort === "highest-price") {
      if (priceA === Number.POSITIVE_INFINITY && priceB === Number.POSITIVE_INFINITY) return 0;
      if (priceA === Number.POSITIVE_INFINITY) return 1;
      if (priceB === Number.POSITIVE_INFINITY) return -1;
      return priceB - priceA;
    }
    if (sort === "discount") {
      const discA = a.lowestInStockOffer
        ? getDiscountPercent(a.lowestInStockOffer.priceInr, a.variant.mrpInr)
        : 0;
      const discB = b.lowestInStockOffer
        ? getDiscountPercent(b.lowestInStockOffer.priceInr, b.variant.mrpInr)
        : 0;
      return discB - discA;
    }
    return `${a.product.name} ${a.variant.label}`.localeCompare(
      `${b.product.name} ${b.variant.label}`
    );
  });
}

/**
 * Generates clearly marked MOCK visual search matches based on filename hints
 * (defaults to running shoes so any uploaded photo showcases the exact Stitch flow).
 * No image leaves the browser; no vision API or scraping is called.
 */
export async function getMockImageMatches(fileName?: string): Promise<MockImageMatch[]> {
  const name = (fileName ?? "").toLowerCase();
  let group: NonNullable<Product["imageSearchGroup"]> = "shoes";

  if (name.includes("phone") || name.includes("iphone") || name.includes("galaxy")) {
    group = "smartphones";
  } else if (name.includes("headphone") || name.includes("sony") || name.includes("audio")) {
    group = "audio";
  } else if (name.includes("macbook") || name.includes("laptop")) {
    group = "laptops";
  }

  const products = SAMPLE_PRODUCTS.filter((p) => p.imageSearchGroup === group).sort(
    (a, b) => (b.imageSearchConfidence ?? 0) - (a.imageSearchConfidence ?? 0)
  );

  const matches: MockImageMatch[] = [];
  for (const product of products.slice(0, 3)) {
    const primaryVariant = SAMPLE_VARIANTS.find((v) => v.productId === product.id);
    if (!primaryVariant) continue;
    const comparison = await compareProductVariant(product, primaryVariant);
    matches.push({
      product,
      variant: primaryVariant,
      confidencePercent: product.imageSearchConfidence ?? 75,
      lowestInStockPriceInr: comparison.lowestInStockOffer?.priceInr ?? null,
    });
  }

  return matches;
}
