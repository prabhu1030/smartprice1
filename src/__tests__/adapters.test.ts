import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  RETAILER_ADAPTERS,
  compareVariant,
  getPlausibleAdapters,
} from "@/lib/adapters/registry";
import { getProductById, SAMPLE_PRODUCTS, SAMPLE_VARIANTS } from "@/lib/data/products";

describe("retailer adapters and plausible catalog rules", () => {
  it("provides dedicated mock adapters for all 5 Indian retailers", () => {
    const ids = RETAILER_ADAPTERS.map((a) => a.retailerId).sort();
    expect(ids).toEqual(["ajio", "amazon", "flipkart", "meesho", "myntra"]);
    expect(RETAILER_ADAPTERS.every((a) => a.mode === "mock")).toBe(true);
  });

  it("never queries fashion-only retailers for Apple iPhone 15", () => {
    const iphone = getProductById("prod-iphone-15")!;
    const plausibleIds = getPlausibleAdapters(iphone).map((a) => a.retailerId).sort();
    expect(plausibleIds).toEqual(["amazon", "flipkart"]);
    expect(plausibleIds).not.toContain("meesho");
    expect(plausibleIds).not.toContain("myntra");
    expect(plausibleIds).not.toContain("ajio");
  });

  it("queries Meesho for affordable fashion/accessories, not flagship sneakers", () => {
    const pegasus = getProductById("prod-nike-pegasus-41")!;
    const tee = getProductById("prod-cotton-tee")!;

    expect(getPlausibleAdapters(pegasus).map((a) => a.retailerId)).not.toContain("meesho");
    expect(getPlausibleAdapters(tee).map((a) => a.retailerId)).toContain("meesho");
  });

  it("keeps distinct variants isolated and never invents affiliate URLs", async () => {
    const v128 = await compareVariant("var-iphone-15-128-blk");
    const v256 = await compareVariant("var-iphone-15-256-blk");

    expect(v128).not.toBeNull();
    expect(v256).not.toBeNull();

    expect(v128!.offers.every((o) => o.variantId === "var-iphone-15-128-blk")).toBe(true);
    expect(v256!.offers.every((o) => o.variantId === "var-iphone-15-256-blk")).toBe(true);
    expect(v128!.lowestInStockOffer!.priceInr).not.toBe(v256!.lowestInStockOffer!.priceInr);

    for (const offer of [...v128!.offers, ...v256!.offers]) {
      expect(offer.affiliateUrl).toBeNull();
      expect(offer.isAffiliateApproved).toBe(false);
      expect(offer.isSampleData).toBe(true);
    }
  });

  it("ensures every sample product has at least one variant and only valid retailers", () => {
    const validIds = new Set(["amazon", "flipkart", "myntra", "meesho", "ajio"]);
    for (const product of SAMPLE_PRODUCTS) {
      expect(product.plausibleRetailers.length).toBeGreaterThan(0);
      for (const retailerId of product.plausibleRetailers) {
        expect(validIds.has(retailerId)).toBe(true);
      }
      expect(SAMPLE_VARIANTS.some((v) => v.productId === product.id)).toBe(true);
    }
  });

  it("puts out-of-stock cheaper AJIO offer last on Nike Pegasus 41 UK 9", async () => {
    const res = await compareVariant("var-pegasus-41-uk9-ind");
    expect(res).not.toBeNull();
    const lastOffer = res!.offers[res!.offers.length - 1];
    expect(lastOffer.retailerId).toBe("ajio");
    expect(lastOffer.inStock).toBe(false);
    expect(lastOffer.priceInr).toBeLessThan(res!.lowestInStockOffer!.priceInr);
    expect(res!.lowestInStockOffer!.retailerId).toBe("myntra");
  });

  it("ensures every variant imageUrl resolves to an existing file in public/", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    for (const variant of SAMPLE_VARIANTS) {
      const relativePath = variant.imageUrl.replace(/^\/+/, "");
      const fullPath = path.join(publicDir, relativePath);
      expect(fs.existsSync(fullPath)).toBe(true);
    }
  });
});
