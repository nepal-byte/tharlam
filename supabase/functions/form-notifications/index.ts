// Pass 10: form-submission email notifications (Supabase Edge Function, Deno).
//
// Triggered by the database webhook in
// supabase/migrations/0013_form_webhooks.sql: every INSERT into
// contact_messages or admission_applications POSTs here with headers
//   Authorization: Bearer <publishable/anon key>   (gateway JWT check)
//   x-webhook-secret: <shared secret>              (verifies DB origin)
// and body { "table": "...", "record": { ...row... } }.
//
// Required Edge Function secrets (Supabase Dashboard → Edge Functions →
// Secrets, or `supabase secrets set`):
//   RESEND_API_KEY            Resend API key (Sending access)
//   ADMIN_NOTIFICATION_EMAIL  inbox that receives notifications
//   WEBHOOK_SECRET            must match vault secret 'form_webhook_secret'
// Optional:
//   FORM_FROM_EMAIL           sender (default onboarding@resend.dev — only
//                             delivers to the Resend account owner until a
//                             domain is verified in Resend)
//
// Deploy: supabase functions deploy form-notifications

interface ContactRecord {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  locale?: unknown;
  created_at?: unknown;
}

interface AdmissionRecord {
  student_name?: unknown;
  age?: unknown;
  grade?: unknown;
  parent_name?: unknown;
  email?: unknown;
  phone?: unknown;
  locale?: unknown;
  created_at?: unknown;
}

function str(value: unknown): string {
  return typeof value === "string" ? value : value == null ? "" : String(value);
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function secretMatches(provided: string | null, expected: string): boolean {
  if (!provided || provided.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= provided.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

async function sendEmail(subject: string, text: string): Promise<void> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const to = Deno.env.get("ADMIN_NOTIFICATION_EMAIL");
  const from = Deno.env.get("FORM_FROM_EMAIL") ?? "onboarding@resend.dev";
  if (!apiKey || !to) {
    throw new Error("RESEND_API_KEY / ADMIN_NOTIFICATION_EMAIL not configured");
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Resend API error ${res.status}: ${detail.slice(0, 300)}`);
  }
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const webhookSecret = Deno.env.get("WEBHOOK_SECRET");
  if (!webhookSecret) {
    console.error("WEBHOOK_SECRET is not configured");
    return jsonResponse({ error: "Webhook secret not configured" }, 500);
  }
  if (!secretMatches(req.headers.get("x-webhook-secret"), webhookSecret)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  let payload: { table?: unknown; record?: unknown };
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const table = str(payload.table);
  const record = (payload.record ?? {}) as Record<string, unknown>;

  try {
    if (table === "contact_messages") {
      const r = record as ContactRecord;
      const subject = str(r.subject) || "general";
      await sendEmail(
        `New contact message (${subject}) from ${str(r.name)}`,
        [
          `Name: ${str(r.name)}`,
          `Email: ${str(r.email)}`,
          `Subject: ${subject}`,
          `Locale: ${str(r.locale) || "en"}`,
          `Received: ${str(r.created_at)}`,
          "",
          str(r.message),
        ].join("\n"),
      );
    } else if (table === "admission_applications") {
      const r = record as AdmissionRecord;
      await sendEmail(
        `New admission application: ${str(r.student_name)} (${
          str(r.grade) || "unspecified grade"
        })`,
        [
          `Student: ${str(r.student_name)}`,
          `Age: ${str(r.age)}`,
          `Grade: ${str(r.grade)}`,
          `Parent: ${str(r.parent_name)}`,
          `Email: ${str(r.email)}`,
          `Phone: ${str(r.phone)}`,
          `Locale: ${str(r.locale) || "en"}`,
          `Received: ${str(r.created_at)}`,
        ].join("\n"),
      );
    } else {
      return jsonResponse({ error: `Unsupported table: ${table}` }, 400);
    }
  } catch (err) {
    console.error("form-notifications failed:", err);
    return jsonResponse({ error: "Notification failed" }, 502);
  }

  return jsonResponse({ ok: true });
});
