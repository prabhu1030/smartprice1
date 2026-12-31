import { createMockRetailerAdapter } from "./mockFactory";
import type { RetailerAdapter } from "./types";

/** Mock adapter for AJIO. Replace with official affiliate feed adapter later. */
export const ajioAdapter: RetailerAdapter = createMockRetailerAdapter("ajio");
