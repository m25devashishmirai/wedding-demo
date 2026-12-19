"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { DESTINATIONS, DestinationPin } from "@/data/weddings";
import { useApp } from "./AppContext";

export function DestinationMap() {
  const [selected, setSelected] = useState<DestinationPin>(DESTINATIONS[2]); // Italy default
  const { openConcierge } = useApp();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Stylized Editorial Map Surface */}
      <div className="lg:col-span-8 relative aspect-[16/9] w-full rounded-[var(--radius-md)] border border-[var(--line-subtle)] bg-[var(--surface-cream)] overflow-hidden">
        {/* Subtle latitude / longitude grid */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(30,26,23,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(30,26,23,0.06) 1px, transparent 1px)",
            backgroundSize: "10% 20%",
          }}
          aria-hidden="true"
        />

        {/* Minimalist continent silhouettes SVG */}
        <svg
          viewBox="0 0 1000 562"
          className="absolute inset-0 h-full w-full text-[var(--surface-linen)]"
          fill="currentColor"
          aria-hidden="true"
        >
          {/* North America */}
          <path d="M120,130 C160,95 260,85 310,120 C335,145 310,195 270,225 C255,250 265,280 230,305 C210,295 190,260 170,245 C140,210 100,175 120,130 Z" />
          {/* South America */}
          <path d="M275,320 C315,315 350,350 355,395 C345,455 310,505 280,520 C265,480 250,415 265,365 Z" />
          {/* Europe */}
          <path d="M445,115 C495,95 570,105 595,140 C590,175 560,210 520,220 C485,220 450,200 440,165 Z" />
          {/* Africa */}
          <path d="M445,235 C515,225 585,245 605,305 C595,380 560,455 515,470 C475,450 455,375 435,315 C425,275 430,250 445,235 Z" />
          {/* Middle East & Asia */}
          <path d="M585,120 C675,90 820,105 875,165 C885,225 835,295 770,320 C725,335 675,305 635,275 C605,255 580,215 585,165 Z" />
          {/* India peninsula accent */}
          <path d="M675,260 L725,260 L705,340 L688,340 Z" />
          {/* SE Asia & Bali */}
          <path d="M760,335 C795,345 835,360 855,385 C830,400 795,390 770,375 Z" />
          {/* Australia */}
          <path d="M800,415 C855,405 900,430 905,465 C895,495 845,505 810,485 C785,470 785,435 800,415 Z" />
        </svg>

        {/* Connection arcs radiating from Paris/Milan hub */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full pointer-events-none"
          aria-hidden="true"
        >
          {DESTINATIONS.map((pin) => {
            if (pin.id === "france") return null;
            const active = selected.id === pin.id;
            const mx = (47 + pin.coordinates.x) / 2;
            const my = Math.min(33, pin.coordinates.y) - 8;
            return (
              <path
                key={pin.id}
                d={`M 47 33 Q ${mx} ${my} ${pin.coordinates.x} ${pin.coordinates.y}`}
                fill="none"
                stroke={active ? "var(--accent-gold-deep)" : "rgba(184,155,106,0.28)"}
                strokeWidth={active ? 0.45 : 0.2}
                strokeDasharray={active ? "none" : "1.2 1.2"}
                className="transition-all duration-500"
              />
            );
          })}
        </svg>

        {/* Interactive Pins */}
        {DESTINATIONS.map((pin) => {
          const isActive = selected.id === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => setSelected(pin)}
              style={{
                left: `${pin.coordinates.x}%`,
                top: `${pin.coordinates.y}%`,
              }}
              aria-label={`Select destination ${pin.name}`}
              aria-pressed={isActive}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
            >
              <span
                className={`relative flex h-4 w-4 items-center justify-center rounded-full transition-transform duration-300 ${
                  isActive ? "scale-125" : "hover:scale-115"
                }`}
              >
                {isActive && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-gold)] opacity-45" />
                )}
                <span
                  className={`relative h-2.5 w-2.5 rounded-full border border-[var(--surface-ivory)] transition-colors ${
                    isActive
                      ? "bg-[var(--accent-gold-deep)]"
                      : "bg-[var(--surface-espresso)] group-hover:bg-[var(--accent-gold-deep)]"
                  }`}
                />
              </span>
              <span
                className={`mt-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium tracking-[0.06em] transition-all ${
                  isActive
                    ? "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)] shadow-sm"
                    : "bg-[var(--surface-ivory)]/90 text-[var(--ink-primary)] opacity-85 group-hover:opacity-100"
                }`}
              >
                {pin.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Destination Detail Panel */}
      <div className="lg:col-span-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[var(--radius-md)] border border-[var(--line-subtle)] bg-[var(--surface-ivory)] p-7 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-2 text-[var(--accent-gold-deep)]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.2em]">{selected.region}</span>
            </div>
            <h3 className="mt-3 font-display text-4xl font-light text-[var(--ink-primary)]">
              {selected.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {selected.highlight}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--line-subtle)] pt-5 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  Best Season
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink-primary)]">
                  {selected.seasonBest}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  Celebrations
                </dt>
                <dd className="mt-1 font-medium text-[var(--ink-primary)]">
                  {selected.weddingsCount}+ filmed
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() =>
                openConcierge({
                  fullscreen: false,
                  payload: {
                    location: selected.name,
                    prompt: `We are dreaming of a wedding in ${selected.name} (${selected.region}). Could you check general availability and share suitable collections?`,
                  },
                })
              }
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--surface-espresso)] px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] hover:bg-[var(--accent-gold-deep)] transition-colors cursor-pointer"
            >
              Enquire for {selected.name} <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </AnimatePresence>

        {/* Quick Destination Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {DESTINATIONS.map((pin) => (
            <button
              key={pin.id}
              type="button"
              onClick={() => setSelected(pin)}
              className={`rounded-full px-3 py-1.5 text-[11px] transition-colors cursor-pointer ${
                selected.id === pin.id
                  ? "bg-[var(--surface-espresso)] text-[var(--ink-on-dark)]"
                  : "border border-[var(--line-subtle)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)]"
              }`}
            >
              {pin.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
