"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import type { LandingLang } from "./landing-types";
import { LANDING_NAV_LINKS } from "./landing-studio-data";

interface LandingNavProps {
  lang: LandingLang;
  onChangeLang: (lang: LandingLang) => void;
  loginLabel: string;
}

const LANG_OPTIONS: Array<{ id: LandingLang; label: string }> = [
  { id: "th", label: "TH" },
  { id: "en", label: "EN" },
  { id: "cn", label: "中文" },
];

export function LandingNav({ lang, onChangeLang, loginLabel }: LandingNavProps) {
  const navLinks = LANDING_NAV_LINKS[lang];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--sheet)]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="size-9 rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-emerald-500 text-white grid place-items-center shadow-md shadow-amber-500/20 transition-transform duration-200 group-hover:scale-105">
            <Layers3 className="size-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm sm:text-base font-bold text-foreground tracking-tight">
              AI Creation Post
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-500 dark:text-amber-400 mt-1">
              Creative Engine
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language Selector"
            className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLang(opt.id)}
                className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                  lang === opt.id
                    ? "bg-foreground text-[var(--sheet)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ThemeToggle />

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-sm hover:brightness-110 transition-all"
          >
            <span>{loginLabel}</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
