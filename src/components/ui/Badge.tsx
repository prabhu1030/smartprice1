import React from "react";

export type BadgeVariant =
  | "lowest-price"
  | "lowest-price-solid"
  | "stock"
  | "out-of-stock"
  | "primary"
  | "neutral"
  | "warning"
  | "numeric";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  // Green is reserved STRICTLY for lowest in-stock price indicators
  "lowest-price": "bg-lowest-price-container text-on-lowest-price-container",
  "lowest-price-solid": "bg-lowest-price text-on-lowest-price",
  stock: "bg-surface-container text-on-surface",
  "out-of-stock": "bg-error-container text-on-error-container",
  primary: "bg-primary-container text-on-primary-container",
  neutral: "bg-surface-container text-on-surface-variant",
  warning: "bg-warning-container text-on-warning-container",
  numeric: "min-w-5 h-5 px-1.5 bg-primary text-on-primary tabular-nums",
};

export function Badge({
  variant = "neutral",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
