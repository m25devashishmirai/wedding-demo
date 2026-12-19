import nodemailer from "nodemailer";
import crypto from "crypto";
import { EmailPreview, LeadRecord } from "./leads-store";
import { SITE } from "./site";

export interface DispatchResult {
  mode: "resend" | "smtp" | "demo-logged";
  previews: EmailPreview[];
}

function buildStudioBody(lead: LeadRecord): string {
  return [
    `New Wedding Enquiry — ${lead.id}`,
    `Source: ${lead.source === "ai-concierge" ? "AI Concierge" : "Contact Form"}`,
    `Language: ${lead.language.toUpperCase()}`,
    "",
    `Names: ${lead.names || "—"}`,
    `Email: ${lead.email || "—"}`,
    `Phone / WhatsApp: ${lead.phone || "—"}`,
    `Wedding Date / Range: ${lead.weddingDate || "—"}`,
    `Location / Destination: ${lead.location || "—"}`,
    `Guest Count: ${lead.guestCount || "—"}`,
    `Events: ${lead.events || "—"}`,
    `Style / Vibe: ${lead.style || "—"}`,
    `Services: ${lead.services || "—"}`,
    `Budget Range: ${lead.budget || "—"}`,
    `How They Found Us: ${lead.referral || "—"}`,
    `Preferred Contact Time: ${lead.preferredContactTime || "—"} (${lead.timezone || "UTC"})`,
    "",
    `Notes: ${lead.notes || "—"}`,
    "",
    `Transcript Messages: ${lead.transcript.length}`,
  ].join("\n");
}

function buildCoupleBody(lead: LeadRecord): string {
  return [
    `Dear ${lead.names || "Couple"},`,
    "",
    `Thank you for sharing your wedding vision with ${SITE.name}.`,
    `We have received your enquiry (Reference: ${lead.id}) and our studio team will reply personally within 24 business hours to confirm availability and arrange a consultation call.`,
    "",
    "Summary of what you shared:",
    `• Date / Season: ${lead.weddingDate || "To be confirmed"}`,
    `• Destination: ${lead.location || "To be confirmed"}`,
    `• Guest Count: ${lead.guestCount || "To be confirmed"}`,
    `• Services: ${lead.services || "To be discussed"}`,
    `• Preferred Contact: ${lead.preferredContactTime || "Flexible"} (${lead.timezone || "UTC"})`,
    "",
    "With warmth,",
    `${SITE.name} Concierge`,
    SITE.studios.join(" · "),
    SITE.email,
  ].join("\n");
}

async function sendViaResend(to: string, subject: string, text: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const from = process.env.EMAIL_FROM || `Maison Éterna <${SITE.email}>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
  });
  return res.ok;
}

async function sendViaSmtp(to: string, subject: string, text: string): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return false;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || user,
    to,
    subject,
    text,
  });
  return true;
}

/**
 * Dispatches both the studio notification email and the couple auto-confirmation.
 * Falls back cleanly to logged previews in Demo Mode when neither Resend nor SMTP
 * credentials are configured.
 */
export async function dispatchEnquiryEmails(lead: LeadRecord): Promise<DispatchResult> {
  const studioTo = process.env.STUDIO_NOTIFICATION_EMAIL || SITE.email;
  const studioSubject = `[${lead.id}] New Wedding Enquiry: ${lead.names || "Unnamed"} (${lead.location || "Destination TBD"})`;
  const studioBody = buildStudioBody(lead);

  const coupleSubject = `We received your enquiry — ${SITE.name} (${lead.id})`;
  const coupleBody = buildCoupleBody(lead);

  let mode: DispatchResult["mode"] = "demo-logged";

  try {
    if (process.env.RESEND_API_KEY) {
      const ok1 = await sendViaResend(studioTo, studioSubject, studioBody);
      const ok2 = lead.email ? await sendViaResend(lead.email, coupleSubject, coupleBody) : true;
      if (ok1 && ok2) mode = "resend";
    } else if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const ok1 = await sendViaSmtp(studioTo, studioSubject, studioBody);
      const ok2 = lead.email ? await sendViaSmtp(lead.email, coupleSubject, coupleBody) : true;
      if (ok1 && ok2) mode = "smtp";
    }
  } catch (err) {
    console.error("[email] Delivery failed, falling back to logged preview:", err);
    mode = "demo-logged";
  }

  const now = new Date().toISOString();
  const previews: EmailPreview[] = [
    {
      id: `mail-${crypto.randomBytes(3).toString("hex")}`,
      leadId: lead.id,
      to: studioTo,
      subject: studioSubject,
      body: studioBody,
      kind: "studio-notification",
      mode,
      sentAt: now,
    },
    {
      id: `mail-${crypto.randomBytes(3).toString("hex")}`,
      leadId: lead.id,
      to: lead.email || "not-provided",
      subject: coupleSubject,
      body: coupleBody,
      kind: "couple-confirmation",
      mode,
      sentAt: now,
    },
  ];

  if (mode === "demo-logged") {
    console.info(`[demo-email] Logged 2 email previews for lead ${lead.id}`);
  }

  return { mode, previews };
}
