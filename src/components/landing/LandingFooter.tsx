"use client";

import React from "react";
import Link from "next/link";
import { Layers3 } from "lucide-react";
import type { LandingCopy } from "./landing-types";

interface LandingFooterProps {
  copy: LandingCopy;
}

const FOOTER_SHORTCUTS = [
  { href: "/dashboard/ai-studio", label: "AI Studio" },
  { href: "/dashboard/planner", label: "Content Planner" },
  { href: "/dashboard/multi-post", label: "Publisher" },
  { href: "/dashboard/monitor", label: "Monitor" },
];

export function LandingFooter({ copy }: LandingFooterProps) {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/75 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-lg bg-gradient-to-br from-amber-500 to-emerald-500 text-white grid place-items-center">
              <Layers3 className="size-4" />
            </div>
            <span className="font-display text-sm font-bold text-foreground">
              AI Creation Post
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground max-w-sm">
            {copy.footerTagline}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-foreground">
            {copy.footerLinksTitle}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_SHORTCUTS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-muted-foreground hover:text-amber-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:text-right space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{copy.footerStatusLabel}</span>
          </div>
          <p className="text-[11px] text-muted-foreground">{copy.footerCopyright}</p>
        </div>
      </div>
    </footer>
  );
}
