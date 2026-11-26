"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles, Terminal } from "lucide-react";
import { HERO_PREVIEW_TABS, type LandingLang } from "./landing-types";

interface LandingHeroPreviewProps {
  lang: LandingLang;
  badgeLabel: string;
}

export function LandingHeroPreview({ lang, badgeLabel }: LandingHeroPreviewProps) {
  const tabs = HERO_PREVIEW_TABS[lang];
  const [activeId, setActiveId] = useState<"brief" | "generate" | "dispatch">("brief");
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="relative rounded-3xl border border-[var(--border-control)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl shadow-black/15 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-amber-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full bg-emerald-500/12 blur-3xl"
      />

      <div className="relative z-10 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground">
            <Terminal className="size-4 text-amber-500" />
            <span>{badgeLabel}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-500 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {current.status}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--sheet)] p-1 border border-[var(--border)]">
          {tabs.map((tab) => {
            const selected = tab.id === current.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`rounded-lg px-2.5 py-2 text-left transition-all cursor-pointer ${
                  selected
                    ? "bg-[var(--surface-elevated)] text-foreground shadow-xs border border-[var(--border-control)]"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                }`}
              >
                <div className="font-mono text-[10px] font-bold text-amber-500">
                  {tab.step}
                </div>
                <div className="text-xs font-bold truncate mt-0.5">{tab.label}</div>
              </button>
            );
          })}
        </div>

        <div className="space-y-3.5">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Sparkles className="size-4 text-amber-500 shrink-0" />
            <span>{current.headline}</span>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--sheet)]/90 p-4 font-mono text-xs leading-relaxed text-foreground/85">
            &ldquo;{current.prompt}&rdquo;
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.outputs.map((out) => (
              <div
                key={out.tag}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]/80 p-3.5 space-y-1.5"
              >
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-3.5" />
                  <span>{out.tag}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {out.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
