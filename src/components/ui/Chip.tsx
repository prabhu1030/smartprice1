import React from "react";

interface ChipProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function SpecChip({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-sm bg-surface-container text-on-surface-variant font-label text-label-sm ${className}`}
    >
      {children}
    </span>
  );
}

export function FilterChip({
  children,
  active = false,
  onClick,
  className = "",
}: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change shrink-0 ${
        active
          ? "bg-primary text-on-primary"
          : "bg-primary-container/60 text-on-primary-container hover:bg-primary-container"
      } ${className}`}
    >
      {children}
    </button>
  );
}
