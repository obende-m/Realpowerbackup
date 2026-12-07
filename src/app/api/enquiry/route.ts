import { enquirySchema, type EnquiryField, type EnquiryResponse } from "@/lib/enquiry";
import { DeliveryNotConfiguredError, deliverEnquiry } from "@/lib/mailer";
import { company } from "@/content/site";

/** Simple per-instance rate limit: 5 enquiries per 10 minutes per IP. */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = performance.timeOrigin + performance.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const json = (body: EnquiryResponse, status = 200) => Response.json(body, { status });

const fallback = `Please call ${company.phones[0].display} or email ${company.email}.`;

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return json({ ok: false, error: `Too many enquiries from this connection. ${fallback}` }, 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "The form could not be read. Please try again." }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<EnquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as EnquiryField;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // A filled honeypot means a bot: answer as success without sending.
    if (fieldErrors.company_website) return json({ ok: true, delivery: "email" });
    return json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, 422);
  }

  try {
    const result = await deliverEnquiry(parsed.data);
    return json({ ok: true, delivery: result.via === "development-log" ? "development-log" : "email" });
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    const status = err instanceof DeliveryNotConfiguredError ? 503 : 502;
    return json({ ok: false, error: `We could not send your enquiry just now. ${fallback}` }, status);
  }
}
