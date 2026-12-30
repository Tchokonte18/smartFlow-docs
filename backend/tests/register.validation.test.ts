import { describe, it, expect } from "vitest";
import { registerSchema } from "../src/validation/auth";

// Helper: returns the names of the fields that failed validation
function failedFields(input: unknown): string[] {
  const result = registerSchema.safeParse(input);
  if (result.success) return [];
  return result.error.issues.map((issue) => String(issue.path[0]));
}

describe("registerSchema", () => {
  it("accepts a valid email and password", () => {
    const result = registerSchema.safeParse({
      email: "user@example.com",
      password: "Passw0rdOK",
    });
    expect(result.success).toBe(true);
  });

  it("trims and lowercases the email (criterion 2)", () => {
    const result = registerSchema.safeParse({
      email: "  User@Example.COM ",
      password: "Passw0rdOK",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("user@example.com");
  });

  it("rejects an email without @ (TC-REG-02)", () => {
    expect(
      failedFields({ email: "userexample.com", password: "Passw0rdOK" }),
    ).toContain("email");
  });

  it("rejects an empty email (TC-REG-03)", () => {
    expect(failedFields({ email: "", password: "Passw0rdOK" })).toContain(
      "email",
    );
  });

  it("rejects a password with 7 characters (TC-REG-04)", () => {
    expect(
      failedFields({ email: "user@example.com", password: "Abcde12" }),
    ).toContain("password");
  });

  it("accepts a password with 8 characters (TC-REG-05)", () => {
    expect(
      failedFields({ email: "user@example.com", password: "Abcdef12" }),
    ).toEqual([]);
  });

  it("rejects a password without a digit (TC-REG-06)", () => {
    expect(
      failedFields({ email: "user@example.com", password: "Abcdefgh" }),
    ).toContain("password");
  });

  it("rejects a password without a letter", () => {
    expect(
      failedFields({ email: "user@example.com", password: "12345678" }),
    ).toContain("password");
  });

  it("accepts a password with 72 characters", () => {
    expect(
      failedFields({
        email: "user@example.com",
        password: "a".repeat(71) + "1",
      }),
    ).toEqual([]);
  });

  it("rejects a password with 73 characters (TC-REG-07)", () => {
    expect(
      failedFields({
        email: "user@example.com",
        password: "a".repeat(72) + "1",
      }),
    ).toContain("password");
  });
});
