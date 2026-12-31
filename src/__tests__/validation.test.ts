import { describe, expect, it } from "vitest";
import {
  getInitials,
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from "@/lib/validation";

describe("auth validation helpers", () => {
  it("validates user names cleanly", () => {
    expect(validateName("").valid).toBe(false);
    expect(validateName("A").valid).toBe(false);
    expect(validateName("Aarav Sharma").valid).toBe(true);
  });

  it("validates emails cleanly", () => {
    expect(validateEmail("").valid).toBe(false);
    expect(validateEmail("not-an-email").valid).toBe(false);
    expect(validateEmail("user@smartprice.in").valid).toBe(true);
  });

  it("enforces minimum password length and confirmation match", () => {
    expect(validatePassword("short").valid).toBe(false);
    expect(validatePassword("smart1234").valid).toBe(true);
    expect(validateConfirmPassword("smart1234", "other1234").valid).toBe(false);
    expect(validateConfirmPassword("smart1234", "smart1234").valid).toBe(true);
  });

  it("computes initials safely", () => {
    expect(getInitials("Aarav Sharma")).toBe("AS");
    expect(getInitials("Priya")).toBe("PR");
    expect(getInitials("")).toBe("SP");
  });
});
