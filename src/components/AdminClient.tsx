"use client";

import React, { useEffect, useState } from "react";
import { Lock, LogOut, Mail, MessageSquare, RefreshCw } from "lucide-react";
import { LeadRecord } from "@/lib/leads-store";
import { SITE } from "@/lib/site";

export function AdminClient() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [aiMode, setAiMode] = useState("demo");
  const [emailMode, setEmailMode] = useState("demo-logged");
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);

  const fetchLeads = async () => {
    setChecking(true);
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setAuthenticated(true);
      setLeads(data.leads || []);
      setAiMode(data.aiMode || "demo");
      setEmailMode(data.emailMode || "demo-logged");
      if (data.leads?.length > 0 && !selectedLead) {
        setSelectedLead(data.leads[0]);
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    void fetchLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setLoginError(data.error || "Incorrect password.");
      return;
    }
    setPassword("");
    await fetchLeads();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setLeads([]);
    setSelectedLead(null);
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--surface-ivory)] pt-24">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
          Loading Studio Portal…
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--surface-ivory)] px-6 pt-24">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface-cream)] p-9 shadow-sm space-y-6"
        >
          <div className="text-center">
            <Lock className="mx-auto h-6 w-6 text-[var(--accent-gold-deep)]" />
            <p className="mt-3 eyebrow">{SITE.name} Studio Portal</p>
            <h1 className="mt-2 font-display text-4xl font-light text-[var(--ink-primary)]">
              Enquiries Console
            </h1>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              Default local demo password: <code className="text-[var(--ink-primary)]">eterna-admin-2026</code>
            </p>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-2">
              Studio Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-md border border-[var(--line-strong)] bg-[var(--surface-ivory)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--accent-gold-deep)]"
            />
          </div>

          {loginError && <p className="text-xs text-red-700">{loginError}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-[var(--surface-espresso)] py-3.5 text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-[var(--surface-ivory)] min-h-screen">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[var(--line-subtle)]">
          <div>
            <p className="eyebrow">Studio Portal · Protected</p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl font-light text-[var(--ink-primary)]">
              Wedding Enquiries ({leads.length})
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              AI Mode: <strong className="uppercase">{aiMode}</strong> · Email Delivery:{" "}
              <strong className="uppercase">{emailMode}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchLeads()}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2 text-[11px] uppercase tracking-[0.14em] hover:bg-[var(--surface-linen)] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-espresso)] px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-on-dark)] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {leads.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-3xl font-light text-[var(--ink-primary)]">
              No enquiries yet.
            </p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Complete a conversation in the AI Concierge or submit the Contact form to see saved leads here.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Lead List */}
            <div className="lg:col-span-4 space-y-3">
              {leads.map((lead) => {
                const active = selectedLead?.id === lead.id;
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => setSelectedLead(lead)}
                    className={`w-full text-start rounded-[var(--radius-md)] border p-4 transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--accent-gold)] bg-[var(--surface-espresso)] text-[var(--ink-on-dark)]"
                        : "border-[var(--line-subtle)] bg-[var(--surface-cream)]/60 text-[var(--ink-primary)] hover:border-[var(--line-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
                      <span className={active ? "text-[var(--accent-gold)]" : "text-[var(--accent-gold-deep)]"}>
                        {lead.id}
                      </span>
                      <span className="opacity-70">
                        {lead.source === "ai-concierge" ? "AI Chat" : "Form"}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-2xl font-light">{lead.names}</p>
                    <p className={`text-xs mt-1 ${active ? "text-[var(--ink-on-dark-muted)]" : "text-[var(--ink-secondary)]"}`}>
                      {lead.location || "Destination TBD"} · {lead.weddingDate || "Date TBD"}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Lead Detail */}
            {selectedLead && (
              <div className="lg:col-span-8 space-y-6">
                <div className="rounded-[var(--radius-md)] border border-[var(--line-subtle)] bg-[var(--surface-cream)]/60 p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[var(--line-subtle)]">
                    <h2 className="font-display text-3xl font-light text-[var(--ink-primary)]">
                      {selectedLead.names}
                    </h2>
                    <span className="text-xs text-[var(--ink-muted)]">
                      {new Date(selectedLead.createdAt).toLocaleString()} · Lang:{" "}
                      {selectedLead.language.toUpperCase()}
                    </span>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    {[
                      ["Email", selectedLead.email],
                      ["Phone / WhatsApp", selectedLead.phone],
                      ["Wedding Date", selectedLead.weddingDate],
                      ["Destination", selectedLead.location],
                      ["Guest Count", selectedLead.guestCount],
                      ["Services", selectedLead.services],
                      ["Events", selectedLead.events],
                      ["Style / Vibe", selectedLead.style],
                      ["Budget", selectedLead.budget],
                      ["Referral", selectedLead.referral],
                      ["Preferred Contact", `${selectedLead.preferredContactTime} (${selectedLead.timezone})`],
                      ["Consent Given", selectedLead.consentGiven ? "Yes" : "No"],
                    ].map(([label, value]) => (
                      <div key={label} className="border-b border-[var(--line-subtle)] pb-2">
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                          {label}
                        </dt>
                        <dd className="mt-0.5 text-[var(--ink-primary)]">{value || "—"}</dd>
                      </div>
                    ))}
                  </dl>
                  {selectedLead.notes && (
                    <div className="mt-4 text-sm">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                        Notes
                      </p>
                      <p className="mt-1 text-[var(--ink-secondary)]">{selectedLead.notes}</p>
                    </div>
                  )}
                </div>

                {/* Email Previews */}
                {selectedLead.emailPreviews && selectedLead.emailPreviews.length > 0 && (
                  <div className="rounded-[var(--radius-md)] border border-[var(--line-subtle)] bg-[var(--surface-ivory)] p-6 space-y-4">
                    <div className="flex items-center gap-2 text-[var(--accent-gold-deep)]">
                      <Mail className="h-4 w-4" />
                      <h3 className="text-xs uppercase tracking-[0.18em]">
                        Dispatched / Previewed Emails ({selectedLead.emailPreviews.length})
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {selectedLead.emailPreviews.map((mail) => (
                        <div
                          key={mail.id}
                          className="rounded-sm border border-[var(--line-subtle)] bg-[var(--surface-cream)]/50 p-4 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2 font-medium text-[var(--ink-primary)]">
                            <span>{mail.subject}</span>
                            <span className="uppercase text-[10px] text-[var(--accent-gold-deep)]">
                              {mail.mode}
                            </span>
                          </div>
                          <p className="mt-1 text-[var(--ink-muted)]">To: {mail.to}</p>
                          <pre className="mt-3 whitespace-pre-wrap font-sans leading-relaxed text-[var(--ink-secondary)]">
                            {mail.body}
                          </pre>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Conversation Transcript */}
                {selectedLead.transcript && selectedLead.transcript.length > 0 && (
                  <div className="rounded-[var(--radius-md)] border border-[var(--line-subtle)] bg-[var(--surface-ivory)] p-6 space-y-4">
                    <div className="flex items-center gap-2 text-[var(--accent-gold-deep)]">
                      <MessageSquare className="h-4 w-4" />
                      <h3 className="text-xs uppercase tracking-[0.18em]">
                        Conversation Transcript ({selectedLead.transcript.length} messages)
                      </h3>
                    </div>
                    <div className="space-y-3 max-h-96 overflow-y-auto pe-2">
                      {selectedLead.transcript.map((msg, i) => (
                        <div
                          key={i}
                          className={`rounded-lg p-3 text-xs leading-relaxed ${
                            msg.role === "user"
                              ? "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] ms-8"
                              : "bg-[var(--surface-cream)] text-[var(--ink-primary)] me-8"
                          }`}
                        >
                          <p className="text-[9px] uppercase tracking-[0.16em] opacity-65 mb-1">
                            {msg.role === "user" ? "Couple" : "Concierge"}
                          </p>
                          {msg.content}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
