import { createMockRetailerAdapter } from "./mockFactory";
import type { RetailerAdapter } from "./types";

/** Mock adapter for Myntra. Replace with official affiliate feed adapter later. */
export const myntraAdapter: RetailerAdapter = createMockRetailerAdapter("myntra");
