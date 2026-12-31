"use client";

import { AlertCircle, Camera, Sparkles, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { useImageSearch } from "@/lib/context/ImageSearchContext";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function ImageUploadDropzone() {
  const router = useRouter();
  const { setPreview } = useImageSearch();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = (file: File) => {
    setError(null);
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please upload a JPG, PNG, or WebP image file.");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError("Image is larger than 5 MB. Please choose a smaller photo.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setError("Could not read this image file. Please try another photo.");
        return;
      }
      setPreview({
        dataUrl: reader.result,
        fileName: file.name,
        fileSizeBytes: file.size,
        mimeType: file.type,
        isSamplePreset: false,
      });
      router.push("/image-search");
    };
    reader.onerror = () => {
      setError("Failed to preview this image. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleTrySample = () => {
    setError(null);
    setPreview({
      dataUrl: "/images/sample-shoe-upload.png",
      fileName: "sample-running-shoe.png",
      fileSizeBytes: 1528242,
      mimeType: "image/png",
      isSamplePreset: true,
    });
    router.push("/image-search");
  };

  return (
    <div className="flex flex-col gap-gutter-xs">
      <label
        htmlFor="image-upload-input"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-wrap items-center justify-between gap-gutter-md px-gutter-md md:px-gutter-lg py-gutter-md rounded-lg border-2 border-dashed transition-colors duration-state-change cursor-pointer text-left ${
          isDragging
            ? "border-primary bg-primary-container/40"
            : "border-outline-variant bg-surface-container-low hover:border-primary hover:bg-primary-container/25"
        }`}
      >
        <div className="flex items-center gap-gutter-md min-w-0">
          <div className="w-11 h-11 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
            <Camera className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-title text-title-md text-on-surface">
              Search by product photo
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Drag &amp; drop or upload JPG, PNG, or WebP (shows a local preview &amp; mock result)
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-md bg-surface-container-lowest border border-outline-variant font-label text-label-md text-primary shrink-0">
          <Upload className="w-4 h-4" aria-hidden="true" />
          <span>Upload Photo</span>
        </span>
        <input
          ref={inputRef}
          id="image-upload-input"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) processFile(file);
            e.target.value = "";
          }}
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-1">
        {error ? (
          <p
            role="alert"
            className="inline-flex items-center gap-1.5 font-body text-body-sm text-error"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        ) : (
          <span className="font-label text-label-sm text-outline">
            Photos stay in your browser — never uploaded to any server.
          </span>
        )}
        <button
          type="button"
          onClick={handleTrySample}
          className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Try sample shoe photo</span>
        </button>
      </div>
    </div>
  );
}
