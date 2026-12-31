import Link from "next/link";
import React from "react";

const PAGE_LINKS = [
  { label: "Homepage", href: "/" },
  { label: "Search & Filters", href: "/search" },
  { label: "Image Search (Mock)", href: "/image-search" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
];

const QUICK_COMPARE_LINKS = [
  { label: "iPhone 15 (128 GB)", href: "/compare/var-iphone-15-128-blk" },
  { label: "Nike Pegasus 41 (UK 9)", href: "/compare/var-pegasus-41-uk9-ind" },
  { label: "Nike Pegasus 41 (UK 10)", href: "/compare/var-pegasus-41-uk10-ind" },
];

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low mt-auto">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg pb-gutter-md border-b border-outline-variant">
          <div className="flex flex-col gap-1.5">
            <p className="font-title text-title-md text-on-surface">SmartPrice India</p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Stage 1 &amp; 2 Preview comparing sample offers across Amazon India, Flipkart, Myntra, Meesho, and AJIO.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-label text-label-md text-on-surface">All Pages</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
              {PAGE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-body-sm text-on-surface-variant hover:text-primary hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-label text-label-md text-on-surface">Quick Compare</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
              {QUICK_COMPARE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-body-sm text-on-surface-variant hover:text-primary hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left text-on-surface-variant">
          <p className="font-body text-body-sm">
            Everything accessible from one place — SmartPrice
          </p>
          <p className="font-label text-label-sm">
            All prices shown are sample data. Visit Store links remain disabled pending approved affiliate links.
          </p>
        </div>
      </div>
    </footer>
  );
}
