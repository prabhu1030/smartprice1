import { createMockRetailerAdapter } from "./mockFactory";
import type { RetailerAdapter } from "./types";

/** Mock adapter for Flipkart. Replace with official Flipkart Affiliate API server adapter later. */
export const flipkartAdapter: RetailerAdapter = createMockRetailerAdapter("flipkart");
