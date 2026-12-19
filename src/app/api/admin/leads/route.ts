import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { readLeads } from "@/lib/leads-store";
import { getSessionToken } from "../login/route";

export async function GET(req: NextRequest) {
  const cookieToken = req.cookies.get("me_admin_session")?.value || "";
  const expected = getSessionToken();

  const a = Buffer.from(cookieToken);
  const b = Buffer.from(expected);
  const valid = a.length === b.length && a.length > 0 && crypto.timingSafeEqual(a, b);

  if (!valid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const leads = await readLeads();
  return NextResponse.json({
    leads,
    aiMode: process.env.GEMINI_API_KEY
      ? "gemini"
      : process.env.OPENAI_API_KEY
      ? "openai"
      : "demo",
    emailMode: process.env.RESEND_API_KEY
      ? "resend"
      : process.env.SMTP_HOST
      ? "smtp"
      : "demo-logged",
  });
}
