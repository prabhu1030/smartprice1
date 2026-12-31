import Link from "next/link";
import React from "react";
import type { Variant } from "@/lib/types";

interface VariantSwitcherProps {
  currentVariantId: string;
  siblingVariants: Variant[];
}

export function VariantSwitcher({
  currentVariantId,
  siblingVariants,
}: VariantSwitcherProps) {
  if (siblingVariants.length <= 1) return null;

  return (
    <section
      aria-label="Switch exact product variant"
      className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
    >
      <div>
        <h2 className="font-label text-label-lg text-on-surface">
          Compare a different exact variant
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          Each variant has its own separate retailer offers — prices are never merged.
        </p>
      </div>
      <div className="flex flex-wrap gap-gutter-sm">
        {siblingVariants.map((variant) => {
          const isCurrent = variant.id === currentVariantId;
          return (
            <Link
              key={variant.id}
              href={`/compare/${variant.id}`}
              aria-current={isCurrent ? "page" : undefined}
              className={`px-3 py-1.5 rounded-full font-label text-label-md border transition-colors duration-state-change ${
                isCurrent
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary hover:text-primary"
              }`}
            >
              {variant.label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
