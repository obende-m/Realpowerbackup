import "server-only";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

import { company } from "@/content/site";
import type { Enquiry } from "./enquiry";

/**
 * Enquiry delivery. Configure ONE provider with environment variables:
 *
 *  Resend (recommended on Vercel)   RESEND_API_KEY, ENQUIRY_FROM_EMAIL
 *  SMTP (e.g. Gmail app password)   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, [SMTP_SECURE]
 *
 *  ENQUIRY_TO_EMAIL  recipient (defaults to the company email)
 *
 * With no provider in development, enquiries are written to
 * .data/enquiries.log and the server console. In production with no
 * provider, delivery fails loudly instead of pretending to succeed.
 */

export type DeliveryResult = { delivered: true; via: "resend" | "smtp" | "development-log" };

export class DeliveryNotConfiguredError extends Error {}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function compose(e: Enquiry) {
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Organisation", e.organisation || "-"],
    ["Enquiry type", e.enquiryType],
    ["Project location", e.location],
    ["Preferred contact", e.contactMethod],
  ];
  const subject = `New enquiry: ${e.enquiryType} from ${e.name}`;
  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nRequirements:\n${e.message}\n\nSent from the website enquiry form`;
  const html = `<div style="font-family:Arial,sans-serif;color:#13201a;max-width:640px">
  <h2 style="color:#0a4527;margin:0 0 16px">New website enquiry</h2>
  <table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:14px">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="border-bottom:1px solid #e4e2da;color:#5b6660;width:38%">${esc(k)}</td><td style="border-bottom:1px solid #e4e2da"><strong>${esc(v)}</strong></td></tr>`,
      )
      .join("")}
  </table>
  <h3 style="color:#0a4527;margin:24px 0 8px">Requirements</h3>
  <p style="white-space:pre-wrap;font-size:14px;line-height:1.6">${esc(e.message)}</p>
  <p style="color:#5b6660;font-size:12px;margin-top:24px">Sent from the ${esc(company.legalName)} website enquiry form.</p>
</div>`;
  return { subject, text, html };
}

export async function deliverEnquiry(e: Enquiry): Promise<DeliveryResult> {
  const to = process.env.ENQUIRY_TO_EMAIL || company.email;
  const { subject, text, html } = compose(e);

  if (process.env.RESEND_API_KEY) {
    const from = process.env.ENQUIRY_FROM_EMAIL || "Real Power Website <onboarding@resend.dev>";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: e.email, subject, text, html }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
    return { delivered: true, via: "resend" };
  }

  if (process.env.SMTP_HOST) {
    const nodemailer = await import("nodemailer");
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: process.env.ENQUIRY_FROM_EMAIL || `"Real Power Website" <${process.env.SMTP_USER}>`,
      to,
      replyTo: e.email,
      subject,
      text,
      html,
    });
    return { delivered: true, via: "smtp" };
  }

  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    const record = JSON.stringify({ receivedAt: new Date().toISOString(), to, subject, enquiry: e });
    await appendFile(path.join(dir, "enquiries.log"), record + "\n", "utf8");
    console.info(`[enquiry] No email provider configured; logged to .data/enquiries.log\n${text}`);
    return { delivered: true, via: "development-log" };
  }

  throw new DeliveryNotConfiguredError("No email provider is configured (set RESEND_API_KEY or SMTP_HOST).");
}
