import { describe, expect, it } from "vitest";
import { formatINR, formatUpdatedAgo } from "@/lib/format";

describe("INR formatting", () => {
  it("formats prices using Indian digit grouping", () => {
    expect(formatINR(114900)).toBe("₹1,14,900");
    expect(formatINR(65999)).toBe("₹65,999");
    expect(formatINR(8499)).toBe("₹8,499");
    expect(formatINR(499)).toBe("₹499");
  });

  it("formats relative updated timestamps cleanly", () => {
    expect(formatUpdatedAgo(1)).toBe("Updated just now");
    expect(formatUpdatedAgo(5)).toBe("Updated 5 mins ago");
    expect(formatUpdatedAgo(120)).toBe("Updated 2h ago");
  });
});
