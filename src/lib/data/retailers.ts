import type { CategoryMeta, RetailerId, RetailerMeta } from "@/lib/types";

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "smartphones",
    label: "Smartphones",
    description: "5G phones compared by exact RAM, storage & color",
  },
  {
    slug: "electronics",
    label: "Electronics",
    description: "Laptops & audio devices by exact configuration",
  },
  {
    slug: "fashion",
    label: "Fashion",
    description: "Apparel compared by exact size & colorway",
  },
  {
    slug: "shoes",
    label: "Shoes",
    description: "Running & casual sneakers by exact UK size",
  },
  {
    slug: "home-appliances",
    label: "Home Appliances",
    description: "Everyday kitchen & home essentials",
  },
  {
    slug: "accessories",
    label: "Accessories",
    description: "Bags, carry & everyday add-ons",
  },
];

export const RETAILERS: Record<RetailerId, RetailerMeta> = {
  amazon: {
    id: "amazon",
    name: "Amazon India",
    shortCode: "AZ",
    supportedCategories: [
      "smartphones",
      "electronics",
      "fashion",
      "shoes",
      "home-appliances",
      "accessories",
    ],
    deliveryNoteDefault: "Free Prime delivery",
  },
  flipkart: {
    id: "flipkart",
    name: "Flipkart",
    shortCode: "FK",
    supportedCategories: [
      "smartphones",
      "electronics",
      "fashion",
      "shoes",
      "home-appliances",
      "accessories",
    ],
    deliveryNoteDefault: "Free standard delivery",
  },
  myntra: {
    id: "myntra",
    name: "Myntra",
    shortCode: "MY",
    supportedCategories: ["fashion", "shoes", "accessories"],
    deliveryNoteDefault: "Free delivery above ₹799",
  },
  meesho: {
    id: "meesho",
    name: "Meesho",
    shortCode: "MS",
    supportedCategories: ["fashion", "accessories"],
    deliveryNoteDefault: "Free delivery · COD available",
  },
  ajio: {
    id: "ajio",
    name: "AJIO",
    shortCode: "AJ",
    supportedCategories: ["fashion", "shoes", "accessories"],
    deliveryNoteDefault: "Free delivery above ₹999",
  },
};

export const RETAILER_LIST: RetailerMeta[] = Object.values(RETAILERS);

export function getCategoryLabel(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}
