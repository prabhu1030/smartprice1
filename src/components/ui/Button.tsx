import React from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "disabled";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary shadow-sm hover:opacity-90 active:opacity-95 focus-visible:ring-2 focus-visible:ring-primary/30",
  secondary:
    "bg-secondary-container text-on-secondary-container border border-outline-variant hover:bg-surface-container-high focus-visible:ring-2 focus-visible:ring-primary/20",
  ghost:
    "bg-transparent text-on-surface-variant hover:text-primary hover:bg-surface-container-low focus-visible:ring-2 focus-visible:ring-primary/20",
  disabled:
    "bg-surface-container-high text-on-surface-variant cursor-not-allowed",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-label-md rounded-sm",
  md: "px-gutter-md py-2 text-label-md rounded-md",
  lg: "px-gutter-lg py-2.5 text-label-lg rounded-md",
};

export function Button({
  variant = "primary",
  size = "md",
  disabled,
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  const effectiveVariant = disabled ? "disabled" : variant;
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-gutter-xs font-label transition-all duration-state-change focus-visible:outline-none shrink-0 ${variantClasses[effectiveVariant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
