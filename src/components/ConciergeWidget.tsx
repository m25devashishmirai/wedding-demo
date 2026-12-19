"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Maximize2,
  MessageCircle,
  Minimize2,
  Send,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { useApp } from "./AppContext";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { ExtractedLeadData } from "@/lib/concierge-engine";
import { LocaleCode } from "@/lib/i18n";

interface MessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const SLOTS = ["10:00", "11:30", "14:00", "16:30", "19:00"];

const WELCOME_BY_LOCALE: Record<LocaleCode, string> = {
  en: "Welcome to Maison Éterna. I'm your wedding concierge—share your date, destination, or dream atmosphere, and I'll check how our studio can craft your celebration.",
  fr: "Bienvenue chez Maison Éterna. Je suis votre concierge mariage : partagez votre date, destination ou ambiance rêvée pour commencer.",
  es: "Bienvenidos a Maison Éterna. Soy su concierge de bodas: cuéntenme su fecha, destino o estilo soñado para comenzar.",
  hi: "मेज़ॉन एटर्ना में आपका स्वागत है। मैं आपका वेडिंग कंसीयर्ज हूँ—अपनी तारीख़, स्थान या पसंद बताएँ, हम साथ मिलकर शुरुआत करेंगे।",
  ar: "مرحبًا بكم في ميزون إيتيرنا. أنا كونسيرج حفلات الزفاف الخاص بكم—شاركوني تاريخكم أو وجهتكم أو الأجواء التي تحلمون بها.",
};

export function ConciergeWidget() {
  const {
    locale,
    t,
    conciergeOpen,
    conciergeFullscreen,
    conciergePayload,
    openConcierge,
    closeConcierge,
    setConciergeFullscreen,
    clearConciergePayload,
  } = useApp();

  const detectedTz = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    } catch {
      return "UTC";
    }
  }, []);

  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: "welcome",
      role: "assistant",
      content: WELCOME_BY_LOCALE[locale] || WELCOME_BY_LOCALE.en,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [aiMode, setAiMode] = useState<"demo" | "gemini" | "openai">("demo");
  const [quickReplies, setQuickReplies] = useState<string[]>([
    "Next spring in Tuscany",
    "Multi-day wedding in Udaipur",
    "Explore packages & ranges",
    "Talk to a human",
  ]);
  const [extracted, setExtracted] = useState<ExtractedLeadData>({
    timezone: detectedTz,
  });
  const [showSummary, setShowSummary] = useState(false);
  const [showScheduler, setShowScheduler] = useState(false);
  const [consent, setConsent] = useState(false);
  const [submittingLead, setSubmittingLead] = useState(false);
  const [leadSaved, setLeadSaved] = useState<{ id: string; emailMode: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [chatLang, setChatLang] = useState<LocaleCode>(locale);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setChatLang(locale);
  }, [locale]);

  // Auto scroll to newest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming, showSummary, leadSaved]);

  // Send contextual prompt automatically when opened from a story/package/map CTA
  useEffect(() => {
    if (!conciergeOpen || !conciergePayload?.prompt) return;
    const prompt = conciergePayload.prompt;
    if (conciergePayload.location || conciergePayload.style) {
      setExtracted((prev) => ({
        ...prev,
        location: conciergePayload.location || prev.location,
        style: conciergePayload.style || prev.style,
      }));
    }
    clearConciergePayload();
    void sendMessage(prompt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conciergeOpen, conciergePayload]);

  // Escape key closes drawer
  useEffect(() => {
    if (!conciergeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeConcierge();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [conciergeOpen, closeConcierge]);

  const sendMessage = async (textOverride?: string) => {
    const content = (textOverride ?? input).trim();
    if (!content || streaming) return;

    if (/^talk to a human$/i.test(content)) {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: "user", content, timestamp: new Date().toISOString() },
        {
          id: `a-${Date.now() + 1}`,
          role: "assistant",
          content: `Of course—you can reach our studio directly on WhatsApp or email ${SITE.email}. You may also pick a preferred consultation slot below and our Creative Director will follow up personally.`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setInput("");
      setShowScheduler(true);
      return;
    }

    if (/looks great|confirm & submit/i.test(content)) {
      setInput("");
      setShowSummary(true);
      return;
    }

    setErrorMsg(null);
    const userMsg: MessageItem = {
      id: `u-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setStreaming(true);

    const assistantId = `a-${Date.now() + 1}`;
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", content: "", timestamp: new Date().toISOString() },
    ]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          extracted,
          locale,
        }),
      });

      if (!res.ok || !res.body) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || "Our concierge is momentarily unavailable. Please try again.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let assembled = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) continue;
          const packet = JSON.parse(line);
          if (packet.type === "delta" && packet.text) {
            assembled += packet.text;
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, content: assembled } : m))
            );
          } else if (packet.type === "meta") {
            if (packet.extracted) {
              setExtracted((prev) => ({ ...prev, ...packet.extracted }));
            }
            if (Array.isArray(packet.quickReplies)) setQuickReplies(packet.quickReplies);
            if (packet.mode) setAiMode(packet.mode);
            if (packet.language) setChatLang(packet.language);
            if (packet.readyToConfirm) setShowSummary(true);
          }
        }
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Connection interrupted.");
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  "I had a brief connection hiccup—please try again, or write to us directly via the contact form or WhatsApp.",
              }
            : m
        )
      );
    } finally {
      setStreaming(false);
    }
  };

  const handleConfirmLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!extracted.names?.trim() || !extracted.email?.trim()) {
      setErrorMsg("Please include your name(s) and email address so our team can respond.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm consent before we save your contact details.");
      return;
    }
    setSubmittingLead(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "ai-concierge",
          language: chatLang,
          names: extracted.names || "",
          email: extracted.email || "",
          phone: extracted.phone || "",
          weddingDate: extracted.weddingDate || "",
          location: extracted.location || "",
          guestCount: extracted.guestCount || "",
          events: extracted.events || "",
          style: extracted.style || "",
          services: extracted.services || "",
          budget: extracted.budget || "",
          referral: extracted.referral || "",
          preferredContactTime: extracted.preferredContactTime || "Flexible",
          timezone: extracted.timezone || detectedTz,
          notes: extracted.notes || "",
          consentGiven: true,
          transcript: messages.map((m) => ({
            role: m.role,
            content: m.content,
            timestamp: m.timestamp,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit your enquiry.");
      }
      setLeadSaved({
        id: data.lead.id,
        emailMode: data.emailResult?.mode || "demo-logged",
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmittingLead(false);
    }
  };

  const widgetDir = chatLang === "ar" ? "rtl" : "ltr";

  return (
    <>
      {/* Floating Concierge Launcher */}
      <AnimatePresence>
        {!conciergeOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 12 }}
            whileHover={{ y: -2 }}
            type="button"
            onClick={() => openConcierge({ fullscreen: false })}
            aria-label="Open AI wedding enquiry concierge"
            className="fixed bottom-5 end-5 z-[70] inline-flex items-center gap-2.5 rounded-full bg-[var(--surface-espresso)] px-5 py-3.5 text-[var(--ink-on-dark)] shadow-2xl border border-[var(--accent-gold)]/40 hover:bg-[var(--accent-gold-deep)] transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.16em]">
              {t("concierge.launcher")}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Concierge Panel / Full-Screen Studio Mode */}
      <AnimatePresence>
        {conciergeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed z-[90] ${
              conciergeFullscreen
                ? "inset-0 bg-[#181412]/70 backdrop-blur-md flex items-center justify-center p-0 sm:p-6"
                : "bottom-0 end-0 sm:bottom-5 sm:end-5 w-full sm:w-[430px] h-[88svh] sm:h-[650px] sm:max-h-[86svh]"
            }`}
          >
            <motion.section
              dir={widgetDir}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal={conciergeFullscreen}
              aria-label={t("concierge.title")}
              className={`flex flex-col bg-[var(--surface-ivory)] text-[var(--ink-primary)] shadow-2xl overflow-hidden ${
                conciergeFullscreen
                  ? "w-full h-full sm:max-w-5xl sm:h-[88svh] sm:rounded-[var(--radius-lg)] border border-[var(--line-strong)]"
                  : "w-full h-full sm:rounded-[var(--radius-lg)] border border-[var(--line-strong)]"
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-3 bg-[var(--surface-espresso)] px-5 py-4 text-[var(--ink-on-dark)]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)] shrink-0" />
                    <h2 className="font-display text-xl font-light truncate">
                      {t("concierge.title")}
                    </h2>
                  </div>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                    {aiMode === "demo" ? t("concierge.demoBadge") : t("concierge.liveBadge")}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConciergeFullscreen(!conciergeFullscreen)}
                    aria-label={conciergeFullscreen ? t("concierge.collapse") : t("concierge.expand")}
                    className="hidden sm:inline-flex rounded-full p-2 text-[var(--ink-on-dark-muted)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {conciergeFullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={closeConcierge}
                    aria-label="Close concierge"
                    className="rounded-full p-2 text-[var(--ink-on-dark-muted)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Handoff Strip */}
              <div className="flex items-center justify-between gap-2 border-b border-[var(--line-subtle)] bg-[var(--surface-cream)] px-4 py-2 text-[10px] uppercase tracking-[0.14em]">
                <button
                  type="button"
                  onClick={() => setShowScheduler((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[var(--accent-gold-deep)] cursor-pointer"
                >
                  <Calendar className="h-3 w-3" /> {t("concierge.bookCall")}
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void sendMessage("Talk to a human")}
                    className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <UserCheck className="h-3 w-3" /> {t("concierge.human")}
                  </button>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent-gold-deep)] hover:underline"
                  >
                    <MessageCircle className="h-3 w-3" /> {t("concierge.whatsapp")}
                  </a>
                </div>
              </div>

              {/* Main Body (Split layout in Full-screen mode on desktop) */}
              <div
                className={`flex-1 min-h-0 flex ${
                  conciergeFullscreen ? "flex-col lg:flex-row" : "flex-col"
                }`}
              >
                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-4">
                  {/* Optional Consultation Slot Picker */}
                  <AnimatePresence>
                    {showScheduler && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mb-3 rounded-[var(--radius-md)] border border-[var(--accent-gold)]/50 bg-[var(--surface-cream)] p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold-deep)]">
                              Book a consultation ({extracted.timezone || detectedTz})
                            </p>
                            <button
                              type="button"
                              onClick={() => setShowScheduler(false)}
                              className="text-xs text-[var(--ink-muted)] cursor-pointer"
                            >
                              Hide
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {SLOTS.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => {
                                  setExtracted((p) => ({
                                    ...p,
                                    preferredContactTime: `Consultation at ${slot}`,
                                  }));
                                  setShowScheduler(false);
                                  setShowSummary(true);
                                }}
                                className="rounded-full border border-[var(--line-strong)] bg-[var(--surface-ivory)] px-3 py-1.5 text-xs hover:bg-[var(--surface-espresso)] hover:text-white transition-colors cursor-pointer"
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] rounded-be-sm"
                            : "bg-[var(--surface-cream)] text-[var(--ink-primary)] border border-[var(--line-subtle)] rounded-bs-sm"
                        }`}
                      >
                        {msg.content || (
                          <span className="inline-flex items-center gap-1 py-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold-deep)] animate-bounce" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold-deep)] animate-bounce [animation-delay:120ms]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold-deep)] animate-bounce [animation-delay:240ms]" />
                          </span>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Quick Reply Chips */}
                  {!streaming && !leadSaved && quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {quickReplies.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => void sendMessage(chip)}
                          className="rounded-full border border-[var(--line-strong)] bg-[var(--surface-ivory)] px-3.5 py-1.5 text-xs text-[var(--ink-primary)] hover:bg-[var(--surface-espresso)] hover:text-[var(--ink-on-dark)] transition-colors cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Lead Saved Confirmation */}
                  {leadSaved && (
                    <div className="rounded-[var(--radius-md)] border border-[var(--accent-gold)] bg-[var(--surface-cream)] p-5 text-center space-y-2">
                      <CheckCircle2 className="mx-auto h-7 w-7 text-[var(--accent-gold-deep)]" />
                      <p className="font-display text-2xl font-light text-[var(--ink-primary)]">
                        Enquiry Confirmed · {leadSaved.id}
                      </p>
                      <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                        Thank you! Our team will reply within 24 business hours.
                        {leadSaved.emailMode === "demo-logged"
                          ? " (Demo email previews saved in Studio Portal.)"
                          : " A confirmation email is on its way."}
                      </p>
                    </div>
                  )}

                  {/* Compact Summary Card (when not in full-screen side rail) */}
                  {showSummary && !leadSaved && !conciergeFullscreen && (
                    <SummaryForm
                      extracted={extracted}
                      setExtracted={setExtracted}
                      consent={consent}
                      setConsent={setConsent}
                      submitting={submittingLead}
                      errorMsg={errorMsg}
                      onSubmit={handleConfirmLead}
                    />
                  )}

                  <div ref={endRef} />
                </div>

                {/* Full-Screen Live Extracted Summary Rail */}
                {conciergeFullscreen && !leadSaved && (
                  <aside className="hidden lg:flex w-[360px] flex-col border-s border-[var(--line-subtle)] bg-[var(--surface-cream)]/60 p-6 overflow-y-auto">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold-deep)]">
                      Live Enquiry Brief
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-light text-[var(--ink-primary)]">
                      Your Celebration Summary
                    </h3>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      Automatically updated as you chat. Edit anytime before confirming.
                    </p>
                    <div className="mt-5">
                      <SummaryForm
                        extracted={extracted}
                        setExtracted={setExtracted}
                        consent={consent}
                        setConsent={setConsent}
                        submitting={submittingLead}
                        errorMsg={errorMsg}
                        onSubmit={handleConfirmLead}
                      />
                    </div>
                  </aside>
                )}
              </div>

              {/* Input Footer */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage();
                }}
                className="border-t border-[var(--line-subtle)] bg-[var(--surface-ivory)] p-3 sm:p-4"
              >
                {errorMsg && !showSummary && (
                  <p className="mb-2 text-[11px] text-red-700">{errorMsg}</p>
                )}
                <div className="flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface-cream)]/70 px-4 py-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={streaming}
                    placeholder={t("concierge.placeholder")}
                    className="flex-1 bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={streaming || !input.trim()}
                    aria-label={t("concierge.send")}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between px-2 text-[10px] text-[var(--ink-muted)]">
                  <span>Replies in EN · FR · ES · HI · AR</span>
                  <button
                    type="button"
                    onClick={() => setShowSummary((v) => !v)}
                    className="underline hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    {showSummary ? "Hide summary" : "Review & submit"}
                  </button>
                </div>
              </form>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function SummaryForm({
  extracted,
  setExtracted,
  consent,
  setConsent,
  submitting,
  errorMsg,
  onSubmit,
}: {
  extracted: ExtractedLeadData;
  setExtracted: React.Dispatch<React.SetStateAction<ExtractedLeadData>>;
  consent: boolean;
  setConsent: (v: boolean) => void;
  submitting: boolean;
  errorMsg: string | null;
  onSubmit: (e: React.FormEvent) => void;
}) {
  const fields: { key: keyof ExtractedLeadData; label: string; placeholder: string; type?: string }[] = [
    { key: "names", label: "Names *", placeholder: "Elena & Matteo" },
    { key: "email", label: "Email *", placeholder: "couple@example.com", type: "email" },
    { key: "phone", label: "Phone / WhatsApp", placeholder: "+44 7700 900077" },
    { key: "weddingDate", label: "Date / Season", placeholder: "Spring 2027" },
    { key: "location", label: "Destination", placeholder: "Tuscany, Italy" },
    { key: "guestCount", label: "Guests", placeholder: "80" },
    { key: "services", label: "Services", placeholder: "Photo & Film" },
    { key: "budget", label: "Budget", placeholder: "$15k – $25k" },
    { key: "style", label: "Style / Events", placeholder: "Classic, Ceremony & Dinner" },
  ];

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface-ivory)] p-4 space-y-3"
    >
      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold-deep)] font-medium">
        Confirm Your Enquiry
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {fields.map((f) => (
          <div key={f.key} className={f.key === "style" ? "sm:col-span-2" : ""}>
            <label className="block text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              {f.label}
            </label>
            <input
              type={f.type || "text"}
              value={extracted[f.key] || ""}
              onChange={(e) => setExtracted((prev) => ({ ...prev, [f.key]: e.target.value }))}
              placeholder={f.placeholder}
              className="mt-0.5 w-full border-b border-[var(--line-subtle)] bg-transparent py-1 text-xs text-[var(--ink-primary)] focus:border-[var(--accent-gold-deep)] focus:outline-none"
            />
          </div>
        ))}
      </div>

      <label className="flex items-start gap-2 pt-1 text-[11px] leading-snug text-[var(--ink-secondary)] cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 accent-[var(--surface-espresso)]"
        />
        <span>
          I consent to {SITE.name} saving these details to reply to my enquiry.{" "}
          <Link href="/privacy" className="underline text-[var(--ink-primary)]">
            Privacy
          </Link>
        </span>
      </label>

      {errorMsg && <p className="text-[11px] text-red-700">{errorMsg}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-[var(--surface-espresso)] py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] disabled:opacity-50 transition-colors cursor-pointer"
      >
        {submitting ? "Submitting…" : "Confirm & Submit Enquiry"}
      </button>
    </form>
  );
}
