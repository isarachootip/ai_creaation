"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CalendarRange,
  Layers,
  Send,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { LandingCopy, LandingLang } from "./landing-types";
import {
  LANDING_CAPABILITIES,
  LANDING_WORKFLOW_STEPS,
  type CapabilityCardItem,
  type LandingIconKey,
} from "./landing-studio-data";

interface LandingWorkflowSectionProps {
  lang: LandingLang;
  copy: LandingCopy;
}

function CapabilityIcon({ icon }: { icon: LandingIconKey }) {
  switch (icon) {
    case "sparkles":
      return <Sparkles className="size-5" />;
    case "wand":
      return <Wand2 className="size-5" />;
    case "calendar":
      return <CalendarRange className="size-5" />;
    case "send":
      return <Send className="size-5" />;
    case "activity":
      return <Activity className="size-5" />;
    case "layers":
      return <Layers className="size-5" />;
  }
}

const ACCENT_STYLES: Record<CapabilityCardItem["accent"], string> = {
  amber: "bg-amber-500/12 text-amber-500 border-amber-500/25",
  emerald: "bg-emerald-500/12 text-emerald-500 border-emerald-500/25",
  sky: "bg-sky-500/12 text-sky-500 border-sky-500/25",
  violet: "bg-violet-500/12 text-violet-500 border-violet-500/25",
};

export function LandingWorkflowSection({ lang, copy }: LandingWorkflowSectionProps) {
  const steps = LANDING_WORKFLOW_STEPS[lang];
  const capabilities = LANDING_CAPABILITIES[lang];

  return (
    <div className="space-y-12">
      <section id="workflow" className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-amber-500">
            {copy.workflowEyebrow}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {copy.workflowTitle}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {copy.workflowSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3.5 transition-colors hover:border-amber-500/35"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-2xl font-extrabold text-amber-500">
                  {step.number}
                </span>
                <span className="rounded-full border border-[var(--border)] bg-[var(--sheet)] px-2.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                  {step.badge}
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-foreground">
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="capabilities" className="space-y-5">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
          {copy.capabilitiesTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {capabilities.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 flex items-start gap-4 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40"
            >
              <div
                className={`size-11 shrink-0 rounded-xl border grid place-items-center ${ACCENT_STYLES[item.accent]}`}
              >
                <CapabilityIcon icon={item.icon} />
              </div>

              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-foreground truncate">
                    {item.title}
                  </h3>
                  <span className="rounded-md bg-[var(--sheet)] border border-[var(--border)] px-2 py-0.5 text-[10px] font-mono font-semibold text-muted-foreground shrink-0">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 pt-1">
                  <span>{item.cta}</span>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
