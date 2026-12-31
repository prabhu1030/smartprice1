"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const STORAGE_KEY_PREFIX = "smartprice_wishlist_v1_";
const DEFAULT_IDS = [
  "var-iphone-15-128-blk",
  "var-pegasus-41-uk9-ind",
  "var-sony-xm5-blk",
];

interface WishlistContextValue {
  savedVariantIds: string[];
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toggleWishlist: (variantId: string) => void;
  removeFromWishlist: (variantId: string) => void;
  isSaved: (variantId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const storageKey = `${STORAGE_KEY_PREFIX}${user?.id ?? "guest"}`;
  const [savedVariantIds, setSavedVariantIds] = useState<string[]>(DEFAULT_IDS);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string")) {
          setSavedVariantIds(parsed);
          return;
        }
      }
      // New guest gets curated starter items; newly registered user starts with guest list
      if (!user) {
        const legacy = window.localStorage.getItem("smartprice_wishlist_v1");
        if (legacy) {
          const parsed = JSON.parse(legacy);
          if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string")) {
            setSavedVariantIds(parsed);
            return;
          }
        }
      }
      setSavedVariantIds(DEFAULT_IDS);
    } catch {
      setSavedVariantIds(DEFAULT_IDS);
    }
  }, [storageKey, user]);

  const persist = (next: string[]) => {
    setSavedVariantIds(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleWishlist = (variantId: string) => {
    if (savedVariantIds.includes(variantId)) {
      persist(savedVariantIds.filter((id) => id !== variantId));
    } else {
      persist([variantId, ...savedVariantIds]);
    }
  };

  const removeFromWishlist = (variantId: string) => {
    persist(savedVariantIds.filter((id) => id !== variantId));
  };

  const isSaved = (variantId: string) => savedVariantIds.includes(variantId);

  return (
    <WishlistContext.Provider
      value={{
        savedVariantIds,
        isDrawerOpen,
        setDrawerOpen,
        toggleWishlist,
        removeFromWishlist,
        isSaved,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return ctx;
}
