// reCAPTCHA v3 verification (Supabase Edge Function, Deno).
//
// Called by the public forms (via frontend/src/lib/contentDb.ts) BEFORE the
// insert into contact_messages / admission_applications:
//   POST /functions/v1/verify-recaptcha   { "token": "...", "action": "contact_form" }
// with the Supabase publishable/anon key as the gateway bearer. The token is
// verified server-side against Google; the insert helpers only proceed when
// this returns { valid: true }.
//
// Required Edge Function secret (Supabase Dashboard → Edge Functions →
// Secrets, or `supabase secrets set`):
//   RECAPTCHA_SECRET_KEY   reCAPTCHA v3 secret key (NEVER a VITE_* var)
//
// Local dev: hostname "localhost" is also accepted (see ALLOWED_HOSTNAMES).
//
// Deploy: supabase functions deploy verify-recaptcha

const EXPECTED_ACTIONS = new Set(['contact_form', 'admission_form']);
const ALLOWED_HOSTNAMES = new Set(['tharlam.vercel.app', 'localhost']);
const MIN_SCORE = 0.5;

interface VerifyResponse {
  valid: boolean;
  score: number;
  error?: string;
}

function jsonResponse(body: VerifyResponse, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function str(value: unknown): string {
  return typeof value === "string" ? value : value == null ? "" : String(value);
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return jsonResponse({ valid: false, score: 0, error: "Method not allowed" }, 405);
  }

  const secret = Deno.env.get("RECAPTCHA_SECRET_KEY");
  if (!secret) {
    console.error("RECAPTCHA_SECRET_KEY is not configured");
    return jsonResponse({ valid: false, score: 0, error: "reCAPTCHA is not configured" }, 500);
  }

  let payload: { token?: unknown; action?: unknown };
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ valid: false, score: 0, error: "Invalid JSON body" }, 400);
  }

  const token = str(payload.token).trim();
  const action = str(payload.action).trim();
  if (!token || !action) {
    return jsonResponse({ valid: false, score: 0, error: "Missing token or action" }, 400);
  }
  if (!EXPECTED_ACTIONS.has(action)) {
    return jsonResponse({ valid: false, score: 0, error: "Unexpected action" }, 400);
  }

  let google: {
    success?: unknown;
    score?: unknown;
    action?: unknown;
    hostname?: unknown;
    "error-codes"?: unknown;
  };
  try {
    const params = new URLSearchParams({ secret, response: token });
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    if (!res.ok) {
      return jsonResponse({ valid: false, score: 0, error: `Google siteverify HTTP ${res.status}` }, 502);
    }
    google = await res.json();
  } catch (err) {
    console.error("verify-recaptcha: siteverify failed:", err);
    return jsonResponse({ valid: false, score: 0, error: "Verification service unavailable" }, 502);
  }

  const score = typeof google.score === "number" ? google.score : 0;
  const checks: Array<[boolean, string]> = [
    [google.success === true, "verification failed"],
    [score >= MIN_SCORE, "score too low"],
    [str(google.action) === action, "action mismatch"],
    [ALLOWED_HOSTNAMES.has(str(google.hostname)), "hostname mismatch"],
  ];
  const failed = checks.find(([ok]) => !ok);

  if (failed) {
    console.warn(
      `verify-recaptcha rejected action=${action} score=${score} hostname=${str(google.hostname)} reason=${failed[1]}`,
    );
    return jsonResponse({ valid: false, score, error: failed[1] });
  }

  return jsonResponse({ valid: true, score });
});
