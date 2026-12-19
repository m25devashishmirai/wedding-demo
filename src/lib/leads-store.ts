import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export interface TranscriptMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface EmailPreview {
  id: string;
  leadId: string;
  to: string;
  subject: string;
  body: string;
  kind: "studio-notification" | "couple-confirmation";
  mode: "resend" | "smtp" | "demo-logged";
  sentAt: string;
}

export interface LeadRecord {
  id: string;
  createdAt: string;
  source: "ai-concierge" | "contact-form";
  language: string;
  names: string;
  email: string;
  phone: string;
  weddingDate: string;
  location: string;
  guestCount: string;
  events: string;
  style: string;
  services: string;
  budget: string;
  referral: string;
  preferredContactTime: string;
  timezone: string;
  notes: string;
  consentGiven: boolean;
  status: "new" | "contacted" | "booked" | "archived";
  transcript: TranscriptMessage[];
  emailPreviews?: EmailPreview[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");
const EMAILS_DIR = path.join(DATA_DIR, "emails");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(EMAILS_DIR, { recursive: true });
}

export async function readLeads(): Promise<LeadRecord[]> {
  try {
    await ensureDir();
    const raw = await fs.readFile(LEADS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveLead(
  input: Omit<LeadRecord, "id" | "createdAt" | "status">
): Promise<LeadRecord> {
  await ensureDir();
  const leads = await readLeads();
  const id = `ME-${new Date().getFullYear()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  const record: LeadRecord = {
    ...input,
    id,
    createdAt: new Date().toISOString(),
    status: "new",
    emailPreviews: [],
  };
  leads.unshift(record);
  const tmpFile = `${LEADS_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(leads, null, 2), "utf8");
  await fs.rename(tmpFile, LEADS_FILE);
  return record;
}

export async function attachEmailPreviews(
  leadId: string,
  previews: EmailPreview[]
): Promise<void> {
  await ensureDir();
  const leads = await readLeads();
  const target = leads.find((l) => l.id === leadId);
  if (!target) return;
  target.emailPreviews = previews;
  const tmpFile = `${LEADS_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(leads, null, 2), "utf8");
  await fs.rename(tmpFile, LEADS_FILE);

  for (const preview of previews) {
    const file = path.join(EMAILS_DIR, `${preview.id}.json`);
    await fs.writeFile(file, JSON.stringify(preview, null, 2), "utf8");
  }
}
