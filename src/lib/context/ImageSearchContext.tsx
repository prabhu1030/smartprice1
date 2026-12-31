"use client";

import React, { createContext, useContext, useState } from "react";

export interface UploadedPreview {
  dataUrl: string;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  isSamplePreset?: boolean;
}

interface ImageSearchContextValue {
  preview: UploadedPreview | null;
  setPreview: (preview: UploadedPreview | null) => void;
  clearPreview: () => void;
}

const ImageSearchContext = createContext<ImageSearchContextValue | null>(null);

export function ImageSearchProvider({ children }: { children: React.ReactNode }) {
  const [preview, setPreview] = useState<UploadedPreview | null>(null);

  const clearPreview = () => setPreview(null);

  return (
    <ImageSearchContext.Provider value={{ preview, setPreview, clearPreview }}>
      {children}
    </ImageSearchContext.Provider>
  );
}

export function useImageSearch() {
  const ctx = useContext(ImageSearchContext);
  if (!ctx) {
    throw new Error("useImageSearch must be used within an ImageSearchProvider");
  }
  return ctx;
}
