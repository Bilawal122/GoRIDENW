"use server";

import { Resend } from "resend";
import { enquirySchema, type EnquiryResult } from "@/types/enquiry";
import { site } from "@/lib/site";

const ipBuckets = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_HITS = 5;

function rateLimit(key: string): boolean {
  const now = Date.now();
  const hits = (ipBuckets.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  ipBuckets.set(key, hits);
  return hits.length <= MAX_HITS;
}

function escape(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function submitEnquiry(
  _prev: EnquiryResult | null,
  formData: FormData
): Promise<EnquiryResult> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = enquirySchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path[0];
      if (typeof path === "string") fieldErrors[path] = issue.message;
    }
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors,
    };
  }

  const d = parsed.data;

  // Honeypot tripped
  if (d.website && d.website.length > 0) {
    return { ok: true };
  }

  // Rate limit by email (no real IP available in a server action easily)
  if (!rateLimit(d.email)) {
    return {
      ok: false,
      error: "Too many submissions. Please try again in a minute.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.contact.email;

  if (!apiKey) {
    // Dev mode — log and pretend it worked so the UI is testable
    if (process.env.NODE_ENV === "development") {
      console.log("[submitEnquiry] (dev) Enquiry received:", d);
      return { ok: true };
    }
    return {
      ok: false,
      error: "Email service not configured. Please call us directly.",
    };
  }

  try {
    const resend = new Resend(apiKey);

    const subject = `New rental enquiry — ${d.name}${d.car ? ` (${d.car})` : ""}`;

    const html = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width:560px;">
        <div style="background:#0a0a0a;color:#ffd60a;padding:20px 24px;border-radius:12px 12px 0 0;">
          <h1 style="margin:0;font-size:22px;letter-spacing:0.5px;">New Go Ride enquiry</h1>
        </div>
        <table style="width:100%;border-collapse:collapse;background:#faf9f5;padding:24px;border-radius:0 0 12px 12px;">
          <tr><td style="padding:8px 0;color:#555;width:140px;">Name</td><td style="padding:8px 0;"><strong>${escape(d.name)}</strong></td></tr>
          <tr><td style="padding:8px 0;color:#555;">Phone</td><td style="padding:8px 0;"><a href="tel:${escape(d.phone)}">${escape(d.phone)}</a></td></tr>
          <tr><td style="padding:8px 0;color:#555;">Email</td><td style="padding:8px 0;"><a href="mailto:${escape(d.email)}">${escape(d.email)}</a></td></tr>
          ${d.council ? `<tr><td style="padding:8px 0;color:#555;">Council</td><td style="padding:8px 0;">${escape(d.council)}</td></tr>` : ""}
          ${d.car ? `<tr><td style="padding:8px 0;color:#555;">Preferred car</td><td style="padding:8px 0;">${escape(d.car)}</td></tr>` : ""}
          ${d.startDate ? `<tr><td style="padding:8px 0;color:#555;">Start date</td><td style="padding:8px 0;">${escape(d.startDate)}</td></tr>` : ""}
          ${d.message ? `<tr><td colspan="2" style="padding:16px 0 8px;color:#555;">Message</td></tr><tr><td colspan="2" style="padding:0 0 8px;">${escape(d.message).replace(/\n/g, "<br/>")}</td></tr>` : ""}
        </table>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: `Go Ride Web <onboarding@resend.dev>`,
      to: [to],
      replyTo: d.email,
      subject,
      html,
    });

    if (error) {
      return { ok: false, error: "Could not send right now. Please try again or call us." };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Something went wrong. Please call or WhatsApp us instead.",
    };
  }
}
