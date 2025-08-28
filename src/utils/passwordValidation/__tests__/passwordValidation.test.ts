import { describe, expect, it } from "vitest";
import { passwordValidation } from "../passwordValidation";

describe("passwordValidation", () => {
  it("accepts a valid password", () => {
    expect(passwordValidation("Abc123!.")).toBe(true);
  });

  it("accepts a valid password", () => {
    expect(passwordValidation("abc123!.")).toBe(false);
  });

  it("accepts a valid password", () => {
    expect(passwordValidation("123123!.")).toBe(false);
  });

  it("accepts a valid password", () => {
    expect(passwordValidation("Abcabc!.")).toBe(false);
  });

  it("accepts a valid password", () => {
    expect(passwordValidation("Abcabc12")).toBe(false);
  });

  it("accepts a valid password", () => {
    expect(passwordValidation("Ac1!")).toBe(false);
  });
});
