import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { parseCustomerRegistration } from "../_shared/customer-registration.ts";

const respond = (body: Record<string, unknown>, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

// Public registration, not a general-purpose customer write endpoint.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond({ error: "Method not allowed" }, 405);
  let registration;
  try { registration = parseCustomerRegistration(await req.json()); }
  catch (error) { return respond({ error: error instanceof Error ? error.message : "Invalid signup details" }, 400); }
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return respond({ error: "Signup temporarily unavailable" }, 503);
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(registration.password));
    const password_hash = Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
    const { password: _password, ...customer } = registration;
    const { error } = await createClient(url, key).from("customers").insert({ ...customer, password_hash });
    if (error) return respond({ error: error.code === "23505" ? "An account with this email already exists" : "Unable to create account" }, error.code === "23505" ? 409 : 500);
    return respond({ ok: true });
  } catch { return respond({ error: "Unable to create account" }, 500); }
});