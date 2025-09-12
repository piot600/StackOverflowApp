import { describe, expect, it } from "vitest";
import {
  passwordValidation,
  registerFromValidation,
  usernameValidation,
} from "./validation";

//password validation unit test
describe("password Validation", () => {
  it("accepts a valid password", () => {
    expect(passwordValidation("Abc123!.")).toBe(true);
  });

  it("rejests without uppercase", () => {
    expect(passwordValidation("abc123!.")).toBe(false);
  });

  it("rejects without lowercase", () => {
    expect(passwordValidation("A23123!.")).toBe(false);
  });

  it("rejests without number", () => {
    expect(passwordValidation("Abcabc!.")).toBe(false);
  });

  it("rejects without symbol", () => {
    expect(passwordValidation("Abcabc12")).toBe(false);
  });

  it("rejest shorter than 6", () => {
    expect(passwordValidation("Ac1!")).toBe(false);
  });
});

//username validation unit test
describe("username validation", () => {
  it("accepts valid username", () => {
    expect(usernameValidation("user2")).toBe(true);
  });
  it("rejects shorther than 5", () => {
    expect(usernameValidation("user")).toBe(false);
  });
});

//register form validation unit test
describe("register form validation", () => {
  it("valid register form", () => {
    expect(registerFromValidation("user2", "User123.", "User123.")).toBe(null);
  });

  it("return string error", () => {
    expect(registerFromValidation("", "", "")).toBe(
      "Username and password are required!"
    );
  });

  it("return string error", () => {
    expect(registerFromValidation("user2", "User123", "User123")).toBe(
      "Password must contain at least one lowercase letter, one uppercase letter, one number and one symbol!"
    );
  });

  it("return string error", () => {
    expect(registerFromValidation("user2", "User123.", "User123")).toBe(
      "Passwords are differend!"
    );
  });
});
