"use client";

import { ChevronDown, Heart, LogIn, LogOut, Tag, UserPlus } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { SearchBar } from "@/components/ui/SearchBar";
import { useAuth } from "@/lib/context/AuthContext";
import { useWishlist } from "@/lib/context/WishlistContext";
import { getInitials } from "@/lib/validation";

interface HeaderProps {
  showNavLinks?: boolean;
  showInlineSearch?: boolean;
  searchQuery?: string;
}

export function Header({
  showNavLinks = false,
  showInlineSearch = false,
  searchQuery = "",
}: HeaderProps) {
  const { savedVariantIds, setDrawerOpen } = useWishlist();
  const { user, isHydrated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        <Link
          href="/"
          className="flex items-center gap-gutter-sm shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <Tag className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-title text-title-lg text-on-surface tracking-tight">
            SmartPrice
          </span>
        </Link>

        {showInlineSearch && (
          <SearchBar
            variant="compact"
            defaultValue={searchQuery}
            placeholder="Search smartphones, shoes, laptops..."
            className="hidden lg:flex flex-1 max-w-lg"
          />
        )}

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1.5 md:gap-gutter-sm shrink-0"
        >
          {showNavLinks && (
            <>
              <Link
                href="/search"
                className="hidden md:inline-block font-label text-label-md text-on-surface-variant hover:text-primary px-2.5 py-2 rounded-md transition-colors duration-state-change"
              >
                Search
              </Link>
              <Link
                href="/image-search"
                className="hidden lg:inline-block font-label text-label-md text-on-surface-variant hover:text-primary px-2.5 py-2 rounded-md transition-colors duration-state-change"
              >
                Image Search
              </Link>
              <Link
                href="/#trending"
                className="hidden md:inline-block font-label text-label-md text-on-surface-variant hover:text-primary px-2.5 py-2 rounded-md transition-colors duration-state-change"
              >
                Trending
              </Link>
              <Link
                href="/#categories"
                className="hidden lg:inline-block font-label text-label-md text-on-surface-variant hover:text-primary px-2.5 py-2 rounded-md transition-colors duration-state-change"
              >
                Categories
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open wishlist (${savedVariantIds.length} saved items)`}
            className="inline-flex items-center gap-1.5 px-2.5 md:px-3.5 py-2 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-container transition-colors duration-state-change"
          >
            <Heart className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Wishlist</span>
            <Badge variant="numeric">{savedVariantIds.length}</Badge>
          </button>

          {!isHydrated ? (
            <div className="w-16 h-9 rounded-md bg-surface-container-low animate-pulse" />
          ) : user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1.5 rounded-full bg-primary-container/50 border border-primary/20 text-on-primary-container font-label text-label-md hover:bg-primary-container transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm">
                  {getInitials(user.name)}
                </span>
                <span className="hidden sm:inline max-w-28 truncate">
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 rounded-lg bg-surface-container-lowest border border-outline-variant shadow-card-hover p-2 flex flex-col gap-1 z-40"
                >
                  <div className="px-3 py-2 border-b border-outline-variant">
                    <p className="font-title text-body-md text-on-surface truncate">
                      {user.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant truncate">
                      {user.email}
                    </p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-[11px]">
                      Local demo account
                    </span>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setDrawerOpen(true);
                    }}
                    className="w-full px-3 py-2 rounded-md text-left font-label text-label-md text-on-surface hover:bg-surface-container-low inline-flex items-center gap-2"
                  >
                    <Heart className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>My Wishlist ({savedVariantIds.length})</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="w-full px-3 py-2 rounded-md text-left font-label text-label-md text-error hover:bg-error-container/30 inline-flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/login"
                className="inline-flex items-center gap-1 px-2.5 md:px-3 py-2 rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors"
              >
                <LogIn className="w-4 h-4 sm:hidden" aria-hidden="true" />
                <span className="hidden sm:inline">Login</span>
                <span className="sr-only sm:hidden">Login</span>
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1 px-2.5 md:px-3.5 py-2 rounded-md bg-primary text-on-primary font-label text-label-md shadow-sm hover:opacity-90 transition-opacity"
              >
                <UserPlus className="w-4 h-4 sm:hidden" aria-hidden="true" />
                <span className="hidden sm:inline">Register</span>
                <span className="sr-only sm:hidden">Register</span>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
