import { ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { PriceHistoryCard } from "@/components/compare/PriceHistoryCard";
import { RetailerOfferRow } from "@/components/compare/RetailerOfferRow";
import { VariantSummaryHeader } from "@/components/compare/VariantSummaryHeader";
import { VariantSwitcher } from "@/components/compare/VariantSwitcher";
import { Header } from "@/components/layout/Header";
import { compareVariant } from "@/lib/adapters/registry";
import { getVariantsForProduct } from "@/lib/data/products";

interface ComparePageProps {
  params: Promise<{ variantId: string }>;
}

export default async function ComparePage({ params }: ComparePageProps) {
  const { variantId } = await params;
  const comparison = await compareVariant(variantId);

  if (!comparison) {
    notFound();
  }

  const { product, variant, offers, lowestInStockOffer, checkedRetailers, errors } =
    comparison;
  const siblingVariants = getVariantsForProduct(product.id);

  return (
    <>
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
        {/* Back link */}
        <div>
          <Link
            href="/search"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to search results</span>
          </Link>
        </div>

        {/* Exact Variant Summary Header */}
        <VariantSummaryHeader
          product={product}
          variant={variant}
          lowestInStockOffer={lowestInStockOffer}
        />

        {/* Sibling Variant Switcher */}
        <VariantSwitcher
          currentVariantId={variant.id}
          siblingVariants={siblingVariants}
        />

        {/* Sample data notice */}
        <div
          role="note"
          className="rounded-md bg-surface-container-low border border-outline-variant px-gutter-md py-3 flex items-start gap-gutter-sm text-on-surface-variant"
        >
          <Info className="w-4 h-4 mt-0.5 text-primary shrink-0" aria-hidden="true" />
          <p className="font-body text-body-sm">
            <strong>Sample Data &amp; Adapter Preview:</strong> Only retailers that plausibly carry{" "}
            <span className="text-on-surface font-medium">{product.name}</span> are queried.
            Every price is sample data, out-of-stock offers are sorted last, and{" "}
            <strong>Visit Store</strong> buttons stay disabled until real, approved affiliate links are configured.
          </p>
        </div>

        {/* Retailer Offers + 90-Day Price History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <section className="lg:col-span-8 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                Retailer Offers (Sorted by Price)
              </h2>
              <span className="font-body text-body-sm text-on-surface-variant">
                {checkedRetailers.length} plausible{" "}
                {checkedRetailers.length === 1 ? "platform" : "platforms"} checked
              </span>
            </div>

            {errors.length > 0 && (
              <div
                role="alert"
                className="rounded-md bg-error-container/40 border border-error/30 p-gutter-md text-on-error-container font-body text-body-sm"
              >
                {errors.map((err) => err.message).join(" ")}
              </div>
            )}

            {offers.length === 0 ? (
              <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-xl text-center">
                <p className="font-title text-title-md text-on-surface">
                  No retailer offers available for this exact variant.
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  Try selecting a different variant or searching another model.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                {offers.map((offer) => (
                  <RetailerOfferRow
                    key={offer.id}
                    offer={offer}
                    isLowestInStock={
                      lowestInStockOffer !== null &&
                      offer.id === lowestInStockOffer.id
                    }
                  />
                ))}
              </div>
            )}
          </section>

          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <PriceHistoryCard
              points={variant.priceHistory90d}
              avg90dInr={variant.avg90dInr}
            />
          </aside>
        </div>
      </main>
    </>
  );
}
