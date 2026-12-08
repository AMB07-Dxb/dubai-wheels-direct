export function parseCustomerRegistration(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid signup details");
  const input = value as Record<string, unknown>;
  if (Object.keys(input).some((key) => !["name", "email", "phone", "country_code", "password"].includes(key))) throw new Error("Unsupported signup field");
  if (typeof input.name !== "string" || !input.name.trim() || input.name.length > 200) throw new Error("Please enter your name");
  if (typeof input.email !== "string" || input.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) throw new Error("Please enter a valid email");
  if (typeof input.password !== "string" || !input.password || input.password.length > 1024) throw new Error("Please enter a password");
  if (input.phone !== undefined && input.phone !== null && (typeof input.phone !== "string" || input.phone.length > 50)) throw new Error("Invalid phone number");
  if (typeof input.country_code !== "string" || !/^\+\d{1,4}$/.test(input.country_code)) throw new Error("Invalid country code");
  return { name: input.name.trim(), email: input.email.trim().toLowerCase(), password: input.password, phone: typeof input.phone === "string" ? input.phone.trim() || null : null, country_code: input.country_code };
}