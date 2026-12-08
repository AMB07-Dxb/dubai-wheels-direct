import { describe, it, expect } from "vitest";
import { parseCustomerRegistration } from "../../supabase/functions/_shared/customer-registration";

const valid = { name: "Test Customer", email: "test@example.com", password: "test-only-password", phone: "12345", country_code: "+971" };
describe("Customer registration boundary", () => {
  it("accepts only registration fields, not a caller-supplied password hash", () => {
    expect(() => parseCustomerRegistration({ ...valid, password_hash: "forged" })).toThrow("Unsupported signup field");
  });
  it("rejects invalid email addresses", () => {
    expect(() => parseCustomerRegistration({ ...valid, email: "invalid" })).toThrow("valid email");
  });
  it("rejects blank customer names", () => {
    expect(() => parseCustomerRegistration({ ...valid, name: " " })).toThrow("name");
  });
  it("normalizes valid details without caller-supplied ownership", () => {
    expect(parseCustomerRegistration({ ...valid, email: " TEST@EXAMPLE.COM " }).email).toBe("test@example.com");
    expect(() => parseCustomerRegistration({ ...valid, id: "someone-else" })).toThrow("Unsupported signup field");
  });
});