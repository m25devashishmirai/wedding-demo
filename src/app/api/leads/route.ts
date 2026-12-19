import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { attachEmailPreviews, saveLead } from "@/lib/leads-store";
import { dispatchEnquiryEmails } from "@/lib/email";

const leadSchema = z.object({
  source: z.enum(["ai-concierge", "contact-form"]).default("ai-concierge"),
  language: z.string().max(8).optional().default("en"),
  names: z.string().min(1, "Please provide your name(s).").max(160),
  email: z.string().email("Please enter a valid email address.").max(180),
  phone: z.string().max(60).optional().default(""),
  weddingDate: z.string().max(120).optional().default(""),
  location: z.string().max(160).optional().default(""),
  guestCount: z.string().max(40).optional().default(""),
  events: z.string().max(300).optional().default(""),
  style: z.string().max(160).optional().default(""),
  services: z.string().max(160).optional().default(""),
  budget: z.string().max(120).optional().default(""),
  referral: z.string().max(120).optional().default(""),
  preferredContactTime: z.string().max(120).optional().default(""),
  timezone: z.string().max(80).optional().default("UTC"),
  notes: z.string().max(2000).optional().default(""),
  consentGiven: z.literal(true),
  transcript: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(3000),
        timestamp: z.string(),
      })
    )
    .optional()
    .default([]),
});

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  const limit = checkRateLimit(`leads:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const raw = await req.json();
    const parsed = leadSchema.parse(raw);
    const saved = await saveLead(parsed);
    const emailResult = await dispatchEnquiryEmails(saved);
    await attachEmailPreviews(saved.id, emailResult.previews);

    return NextResponse.json(
      {
        ok: true,
        lead: {
          id: saved.id,
          names: saved.names,
          email: saved.email,
          weddingDate: saved.weddingDate,
          location: saved.location,
          createdAt: saved.createdAt,
        },
        emailResult: {
          mode: emailResult.mode,
          count: emailResult.previews.length,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: err.issues[0]?.message || "Please check the required enquiry fields." },
        { status: 400 }
      );
    }
    console.error("[api/leads] Error saving lead:", err);
    return NextResponse.json(
      { error: "Could not save your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
