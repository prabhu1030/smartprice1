import { createMockRetailerAdapter } from "./mockFactory";
import type { RetailerAdapter } from "./types";

/** Mock adapter for Amazon India. Replace with official PA-API server adapter later. */
export const amazonAdapter: RetailerAdapter = createMockRetailerAdapter("amazon");
