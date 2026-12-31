"use client";

import { AlertCircle, Info, Sparkles, Upload } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { getMockImageMatches } from "@/lib/adapters/registry";
import { useImageSearch } from "@/lib/context/ImageSearchContext";
import { formatINR } from "@/lib/format";
import type { MockImageMatch } from "@/lib/types";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function ImageSearchResults() {
  const { preview, setPreview } = useImageSearch();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [matches, setMatches] = useState<MockImageMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const activePreview = preview ?? {
    dataUrl: "/images/sample-shoe-upload.png",
    fileName: "sample-running-shoe.png",
    fileSizeBytes: 1528242,
    mimeType: "image/png",
    isSamplePreset: true,
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = window.setTimeout(async () => {
      const results = await getMockImageMatches(activePreview.fileName);
      if (active) {
        setMatches(results);
        setLoading(false);
      }
    }, 300);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [activePreview.fileName, activePreview.dataUrl]);

  const handleFileChange = (file: File) => {
    setUploadError(null);
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setUploadError("Please choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setUploadError("Image must be 5 MB or smaller.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setUploadError("Could not read this file. Please try again.");
        return;
      }
      setPreview({
        dataUrl: reader.result,
        fileName: file.name,
        fileSizeBytes: file.size,
        mimeType: file.type,
        isSamplePreset: false,
      });
    };
    reader.onerror = () => setUploadError("Failed to read the selected image.");
    reader.readAsDataURL(file);
  };

  const formattedSize =
    activePreview.fileSizeBytes >= 1024 * 1024
      ? `${(activePreview.fileSizeBytes / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(activePreview.fileSizeBytes / 1024))} KB`;

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Header */}
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <h1 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
            Is this your product?
          </h1>
          <Badge variant="warning">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mock result</span>
          </Badge>
        </div>

        <p className="font-body text-body-md text-on-surface-variant">
          Previewing your local image with simulated visual matching across sample Indian catalog products.
        </p>

        {/* Clearly marked mock notice */}
        <div
          role="note"
          className="rounded-md bg-warning-container/60 border border-warning/30 px-gutter-md py-3 flex items-start gap-gutter-sm text-on-warning-container"
        >
          <Info className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <p className="font-body text-body-sm">
            <strong>Mock Visual Search Result:</strong> No image leaves your browser and no live AI vision model is called in Stage 1 &amp; 2. Matches and prices below are simulated sample data.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Uploaded Photo Preview Card */}
        <section className="lg:col-span-4 rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg shadow-card flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-on-surface">
              Your Uploaded Photo
            </h2>
            <Badge variant="primary">
              {activePreview.isSamplePreset ? "Sample Preview" : "Local Preview"}
            </Badge>
          </div>

          <div className="w-full h-64 rounded-md overflow-hidden border border-outline-variant bg-surface-container-low">
            <img
              src={activePreview.dataUrl}
              alt={`Preview of ${activePreview.fileName}`}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-on-surface-variant font-body text-body-sm flex items-center justify-between gap-2">
            <span className="truncate font-mono text-mono-sm">
              {activePreview.fileName}
            </span>
            <span className="shrink-0">{formattedSize}</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileChange(file);
              e.target.value = "";
            }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-gutter-xs py-2.5 px-gutter-md rounded-md bg-secondary-container text-on-secondary-container border border-outline-variant font-label text-label-md hover:bg-surface-container-high transition-colors"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Upload a Different Photo</span>
          </button>

          {uploadError && (
            <p
              role="alert"
              className="inline-flex items-center gap-1.5 font-body text-body-sm text-error"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{uploadError}</span>
            </p>
          )}
        </section>

        {/* Likely Mock Matches */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-lg text-on-surface">
              Likely Matches (Mock)
            </h2>
            <span className="font-label text-label-sm text-outline">
              Select exact variant to compare
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col gap-gutter-md" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-32 rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-md animate-pulse flex gap-gutter-md items-center"
                >
                  <div className="w-24 h-24 rounded-md bg-surface-container" />
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="h-4 w-28 rounded-full bg-surface-container" />
                    <div className="h-5 w-48 rounded bg-surface-container" />
                    <div className="h-4 w-36 rounded bg-surface-container" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            matches.map((match, index) => {
              const isTop = index === 0;
              return (
                <article
                  key={match.variant.id}
                  className={`rounded-lg bg-surface-container-lowest p-gutter-md shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md ${
                    isTop
                      ? "border-2 border-primary"
                      : "border border-outline-variant"
                  }`}
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-md bg-surface-container-low p-2 flex items-center justify-center shrink-0">
                      <img
                        src={match.variant.imageUrl}
                        alt={match.variant.imageAlt}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex flex-col gap-1 min-w-0">
                      <Badge
                        variant={isTop ? "primary" : "neutral"}
                        className="self-start"
                      >
                        {match.confidencePercent}% Mock Match
                      </Badge>
                      <h3 className="font-title text-title-lg text-on-surface truncate">
                        {match.product.name}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Exact variant: {match.variant.label}
                      </p>
                      <div className="flex items-baseline gap-2 pt-1">
                        {match.lowestInStockPriceInr !== null ? (
                          <span className="font-title text-title-md text-on-surface tabular-nums">
                            From {formatINR(match.lowestInStockPriceInr)}
                          </span>
                        ) : (
                          <span className="font-label text-label-md text-error">
                            Out of Stock
                          </span>
                        )}
                        <span className="font-label text-label-sm text-outline">
                          Sample price
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/compare/${match.variant.id}`}
                    className={`inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-md font-label shrink-0 transition-all ${
                      isTop
                        ? "bg-primary text-on-primary text-label-lg hover:opacity-90"
                        : "bg-secondary-container text-on-secondary-container border border-outline-variant text-label-md hover:bg-surface-container-high"
                    }`}
                  >
                    {isTop ? "Yes, Compare Prices" : "Compare Prices"}
                  </Link>
                </article>
              );
            })
          )}
        </section>
      </div>
    </div>
  );
}
