import { describe, expect, it } from "vitest";
import {
  canVisitStore,
  filterOffersForVariant,
  getDiscountPercent,
  getLowestInStockOffer,
  sortOffersByPrice,
} from "@/lib/offers";
import type { RetailerOffer } from "@/lib/types";

function makeOffer(overrides: Partial<RetailerOffer>): RetailerOffer {
  return {
    id: "offer-default",
    variantId: "var-a",
    productId: "prod-a",
    retailerId: "amazon",
    retailerName: "Amazon India",
    retailerShortCode: "AZ",
    priceInr: 10000,
    mrpInr: 12000,
    inStock: true,
    deliveryText: "Free delivery",
    updatedMinutesAgo: 5,
    affiliateUrl: null,
    isAffiliateApproved: false,
    isSampleData: true,
    dataSource: "mock-adapter",
    ...overrides,
  };
}

describe("offer sorting and guardrails", () => {
  it("sorts in-stock offers ascending and places out-of-stock offers last even if cheaper", () => {
    const offers: RetailerOffer[] = [
      makeOffer({ id: "oos-cheap", retailerId: "ajio", retailerName: "AJIO", priceInr: 7999, inStock: false }),
      makeOffer({ id: "in-mid", retailerId: "flipkart", retailerName: "Flipkart", priceInr: 8799, inStock: true }),
      makeOffer({ id: "oos-high", retailerId: "amazon", retailerName: "Amazon India", priceInr: 9500, inStock: false }),
      makeOffer({ id: "in-low", retailerId: "myntra", retailerName: "Myntra", priceInr: 8499, inStock: true }),
    ];

    const sorted = sortOffersByPrice(offers);
    expect(sorted.map((o) => o.id)).toEqual([
      "in-low",
      "in-mid",
      "oos-cheap",
      "oos-high",
    ]);
  });

  it("picks only the cheapest IN-STOCK offer as lowest price", () => {
    const offers: RetailerOffer[] = [
      makeOffer({ id: "oos-cheap", priceInr: 7999, inStock: false }),
      makeOffer({ id: "in-low", priceInr: 8499, inStock: true }),
      makeOffer({ id: "in-high", priceInr: 9195, inStock: true }),
    ];

    expect(getLowestInStockOffer(offers)?.id).toBe("in-low");
  });

  it("returns null lowest offer when all offers are out of stock", () => {
    const offers: RetailerOffer[] = [
      makeOffer({ id: "oos-1", priceInr: 7000, inStock: false }),
      makeOffer({ id: "oos-2", priceInr: 8000, inStock: false }),
    ];

    expect(getLowestInStockOffer(offers)).toBeNull();
  });

  it("never enables Visit Store unless in stock, approved, and has valid http(s) URL", () => {
    expect(canVisitStore(makeOffer({}))).toBe(false);
    expect(
      canVisitStore(makeOffer({ affiliateUrl: "https://example.com", isAffiliateApproved: false }))
    ).toBe(false);
    expect(
      canVisitStore(makeOffer({ affiliateUrl: null, isAffiliateApproved: true }))
    ).toBe(false);
    expect(
      canVisitStore(makeOffer({ affiliateUrl: "javascript:alert(1)", isAffiliateApproved: true }))
    ).toBe(false);
    expect(
      canVisitStore(makeOffer({ affiliateUrl: "https://example.com", isAffiliateApproved: true, inStock: false }))
    ).toBe(false);
    expect(
      canVisitStore(makeOffer({ affiliateUrl: "https://example.com/dp/123", isAffiliateApproved: true, inStock: true }))
    ).toBe(true);
  });

  it("filters offers strictly to a single variant ID", () => {
    const offers = [
      makeOffer({ id: "v1-az", variantId: "var-iphone-15-128-blk" }),
      makeOffer({ id: "v2-az", variantId: "var-iphone-15-256-blk" }),
    ];

    expect(filterOffersForVariant(offers, "var-iphone-15-128-blk").map((o) => o.id)).toEqual([
      "v1-az",
    ]);
  });

  it("computes clamped discount percentage cleanly", () => {
    expect(getDiscountPercent(65999, 79900)).toBe(17);
    expect(getDiscountPercent(79900, 79900)).toBe(0);
    expect(getDiscountPercent(85000, 79900)).toBe(0);
  });
});
