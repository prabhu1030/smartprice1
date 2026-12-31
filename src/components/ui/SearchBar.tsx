"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface SearchBarProps {
  defaultValue?: string;
  placeholder?: string;
  variant?: "hero" | "compact";
  className?: string;
  onSearchSubmit?: (query: string) => void;
}

export function SearchBar({
  defaultValue = "",
  placeholder = "Search smartphones, laptops, shoes...",
  variant = "hero",
  className = "",
  onSearchSubmit,
}: SearchBarProps) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (onSearchSubmit) {
      onSearchSubmit(trimmed);
      return;
    }
    const qs = trimmed ? `?q=${encodeURIComponent(trimmed)}` : "";
    router.push(`/search${qs}`);
  };

  if (variant === "compact") {
    return (
      <form
        role="search"
        onSubmit={handleSubmit}
        className={`flex items-center gap-gutter-sm bg-surface-container-low border border-outline-variant rounded-md px-3 py-1.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition-all duration-state-change ${className}`}
      >
        <Search className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Search products across Indian platforms"
          placeholder={placeholder}
          className="flex-1 min-w-0 bg-transparent border-0 font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none py-1"
        />
        <button
          type="submit"
          className="px-3 py-1.5 rounded-sm bg-primary text-on-primary font-label text-label-md hover:opacity-90 transition-opacity duration-state-change shrink-0"
        >
          Search
        </button>
      </form>
    );
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex items-center gap-gutter-sm bg-surface-container-lowest border border-outline-variant rounded-lg p-2 shadow-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all duration-state-change ${className}`}
    >
      <Search
        className="w-5 h-5 md:w-6 md:h-6 text-outline ml-2 shrink-0"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Search products across Indian platforms"
        placeholder={placeholder}
        className="flex-1 min-w-0 bg-transparent border-0 font-body text-body-md md:text-body-lg text-on-surface placeholder:text-outline focus:outline-none py-2"
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center px-gutter-md md:px-gutter-xl py-2.5 md:py-3 rounded-md bg-primary text-on-primary font-label text-label-md md:text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change shrink-0"
      >
        Search
      </button>
    </form>
  );
}
