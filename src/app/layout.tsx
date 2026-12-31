import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import React from "react";
import { Footer } from "@/components/layout/Footer";
import { WishlistDrawer } from "@/components/layout/WishlistDrawer";
import { AuthProvider } from "@/lib/context/AuthContext";
import { ImageSearchProvider } from "@/lib/context/ImageSearchContext";
import { WishlistProvider } from "@/lib/context/WishlistContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SmartPrice — Find the Best Price. Shop Smarter.",
  description:
    "Compare exact product variants across Amazon India, Flipkart, Myntra, Meesho, and AJIO. Stage 1 & 2 preview using clearly labeled sample data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-on-background">
        <AuthProvider>
          <WishlistProvider>
            <ImageSearchProvider>
              {children}
              <Footer />
              <WishlistDrawer />
            </ImageSearchProvider>
          </WishlistProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
