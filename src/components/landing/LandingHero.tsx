"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  PLATFORM_CONFIG,
  type LandingCopy,
  type LandingLang,
} from "./landing-types";
import { LandingHeroPreview } from "./LandingHeroPreview";

interface LandingHeroProps {
  lang: LandingLang;
  copy: LandingCopy;
  isDemo: boolean;
  totalPosts: number;
  totalChannels: number;
  totalSuccess: number;
  uniquePlatforms: string[];
}

export function LandingHero({
  lang,
  copy,
  isDemo,
  totalPosts,
  totalChannels,
  totalSuccess,
  uniquePlatforms,
}: LandingHeroProps) {
  const metrics = [
    { value: totalPosts, label: copy.metricPosts },
    { value: totalChannels, label: copy.metricChannels },
    { value: totalSuccess, label: copy.metricDispatches },
  ];

  return (
    <section className="relative pt-4 pb-6 sm:pt-8 sm:pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-600 dark:text-amber-300">
              <Sparkles className="size-3.5" />
              <span>{copy.eyebrow}</span>
            </span>
            {isDemo && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                {copy.sampleDataPill}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.12]">
              {copy.heroLine1}{" "}
              <span className="bg-gradient-to-r from-amber-500 via-orange-400 to-emerald-400 bg-clip-text text-transparent">
                {copy.heroHighlight}
              </span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground max-w-xl">
              {copy.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:brightness-110 hover:-translate-y-0.5"
            >
              <span>{copy.ctaPrimary}</span>
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--surface)] px-5 py-3 text-sm font-bold text-foreground transition-all hover:border-amber-500/50 hover:-translate-y-0.5"
            >
              <span>{copy.ctaSecondary}</span>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--border)]">
            {metrics.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums text-foreground">
                  {item.value}
                </div>
                <div className="text-[11px] font-semibold text-muted-foreground leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {uniquePlatforms.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-semibold text-muted-foreground mr-1">
                {copy.supportedLabel}:
              </span>
              {uniquePlatforms.map((platform) => {
                const cfg = PLATFORM_CONFIG[platform];
                if (!cfg) return null;
                return (
                  <span
                    key={platform}
                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-bold text-white"
                    style={{ background: cfg.bg }}
                  >
                    {cfg.icon}
                    <span>{cfg.label}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          <LandingHeroPreview lang={lang} badgeLabel={copy.previewBadge} />
        </div>
      </div>
    </section>
  );
}
