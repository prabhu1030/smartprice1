import { createMockRetailerAdapter } from "./mockFactory";
import type { RetailerAdapter } from "./types";

/** Mock adapter for Meesho. Replace with official partner feed adapter later. */
export const meeshoAdapter: RetailerAdapter = createMockRetailerAdapter("meesho");
