"use client";

import React, { useMemo, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { LandingNav } from "@/components/landing/LandingNav";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingWorkflowSection } from "@/components/landing/LandingWorkflowSection";
import { LandingGalleryCard } from "@/components/landing/LandingGalleryCard";
import { LandingFooter } from "@/components/landing/LandingFooter";
import {
  getDemoPosts,
  LANDING_COPY,
  PLATFORM_CONFIG,
  type LandingLang,
  type LandingPost,
} from "@/components/landing/landing-types";

interface LandingClientProps {
  dbPosts: LandingPost[];
  initialTotal: number;
  initialChannels: number;
  initialSuccessCount?: number;
  initialPlatforms?: string[];
  hiddenCount?: number;
  isSuperAdmin?: boolean;
}

export default function LandingClient({
  dbPosts,
  initialTotal,
  initialChannels,
  initialSuccessCount,
  initialPlatforms,
  hiddenCount = 0,
  isSuperAdmin = false,
}: LandingClientProps) {
  const [lang, setLang] = useState<LandingLang>("th");
  const [showHidden, setShowHidden] = useState(false);
  const [platformFilter, setPlatformFilter] = useState<string>("ALL");
  const copy = LANDING_COPY[lang];

  const visibleDbPosts = showHidden
    ? dbPosts
    : dbPosts.filter((p) => p.effectivelyVisible !== false);

  const isDemo = visibleDbPosts.length === 0;
  const allPosts = useMemo(
    () => (isDemo ? getDemoPosts(lang) : visibleDbPosts),
    [isDemo, lang, visibleDbPosts]
  );

  const hasRealSystemStats = initialTotal > 0;
  const totalPosts = hasRealSystemStats ? initialTotal : allPosts.length;
  const totalChannels = hasRealSystemStats ? initialChannels : 5;
  const totalSuccess = hasRealSystemStats
    ? initialSuccessCount ??
      dbPosts.reduce((sum, post) => sum + post.channels.length, 0)
    : allPosts.reduce((sum, post) => sum + post.channels.length, 0);

  const uniquePlatforms = useMemo(() => {
    if (hasRealSystemStats && initialPlatforms && initialPlatforms.length > 0) {
      return initialPlatforms;
    }
    return [
      ...new Set(allPosts.flatMap((post) => post.channels.map((ch) => ch.platform))),
    ];
  }, [allPosts, hasRealSystemStats, initialPlatforms]);

  const filteredPosts = useMemo(() => {
    if (platformFilter === "ALL") return allPosts;
    return allPosts.filter((post) =>
      post.channels.some((ch) => ch.platform === platformFilter)
    );
  }, [allPosts, platformFilter]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--sheet)] text-foreground">
      <LandingNav lang={lang} onChangeLang={setLang} loginLabel={copy.login} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-14 sm:space-y-16">
        <LandingHero
          lang={lang}
          copy={copy}
          isDemo={isDemo && !hasRealSystemStats}
          totalPosts={totalPosts}
          totalChannels={totalChannels}
          totalSuccess={totalSuccess}
          uniquePlatforms={uniquePlatforms}
        />

        <LandingWorkflowSection lang={lang} copy={copy} />

        <section id="showcase" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--border)]">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-amber-500">
                {copy.showcaseEyebrow}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {copy.showcaseTitle}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isSuperAdmin && (
                <button
                  type="button"
                  onClick={() => setShowHidden((prev) => !prev)}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-bold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    showHidden
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/40"
                      : "bg-[var(--surface)] text-muted-foreground hover:text-foreground border-[var(--border)]"
                  }`}
                >
                  {showHidden ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                  <span>
                    {showHidden
                      ? `แสดงรวมที่ซ่อน (${hiddenCount})`
                      : `ที่ซ่อนไว้ (${hiddenCount})`}
                  </span>
                </button>
              )}

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPlatformFilter("ALL")}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-bold border transition-colors cursor-pointer ${
                    platformFilter === "ALL"
                      ? "bg-foreground text-[var(--sheet)] border-foreground"
                      : "bg-[var(--surface)] text-muted-foreground hover:text-foreground border-[var(--border)]"
                  }`}
                >
                  {copy.showcaseAllFilter} ({allPosts.length})
                </button>
                {uniquePlatforms.map((platform) => {
                  const cfg = PLATFORM_CONFIG[platform];
                  if (!cfg) return null;
                  const active = platformFilter === platform;
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => setPlatformFilter(platform)}
                      className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold border transition-colors cursor-pointer ${
                        active
                          ? "bg-amber-500 text-slate-950 border-amber-500"
                          : "bg-[var(--surface)] text-muted-foreground hover:text-foreground border-[var(--border)]"
                      }`}
                    >
                      {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 p-10 text-center text-sm text-muted-foreground">
              {copy.showcaseEmptyFilter}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPosts.map((post) => (
                <LandingGalleryCard
                  key={post.id}
                  post={post}
                  lang={lang}
                  isSuperAdmin={isSuperAdmin}
                  isDemoCard={isDemo}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <LandingFooter copy={copy} />
    </div>
  );
}
