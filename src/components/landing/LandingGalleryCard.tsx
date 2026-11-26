"use client";

import React from "react";
import { ExternalLink, FileText, Pin, Play } from "lucide-react";
import {
  formatLandingDate,
  getExternalPostUrl,
  PLATFORM_CONFIG,
  type LandingLang,
  type LandingPost,
} from "./landing-types";
import { ShowcaseCardAdminBar } from "./ShowcaseCardAdminBar";

interface LandingGalleryCardProps {
  post: LandingPost;
  lang: LandingLang;
  isSuperAdmin?: boolean;
  isDemoCard?: boolean;
}

export function LandingGalleryCard({
  post,
  lang,
  isSuperAdmin = false,
  isDemoCard = false,
}: LandingGalleryCardProps) {
  const mainMedia = post.images?.[0];
  const isVideo =
    mainMedia?.type === "video" || Boolean(mainMedia?.fileName?.endsWith(".mp4"));
  const isHidden = post.effectivelyVisible === false;

  return (
    <article
      className={`group rounded-2xl border bg-[var(--surface)] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 ${
        isHidden
          ? "opacity-60 border-dashed border-amber-500/50"
          : post.isPinnedOnLanding
          ? "border-amber-500/50 ring-1 ring-amber-500/20"
          : "border-[var(--border)] hover:border-amber-500/35"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--sheet)] border-b border-[var(--border)]">
        {isSuperAdmin && !isDemoCard && (
          <ShowcaseCardAdminBar
            postId={post.id}
            showOnLanding={post.showOnLanding ?? true}
            isPinnedOnLanding={post.isPinnedOnLanding ?? false}
            workspaceShowOnLanding={post.workspaceShowOnLanding ?? true}
          />
        )}

        {!isSuperAdmin && post.isPinnedOnLanding && (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-md bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-slate-950 shadow-sm">
            <Pin className="size-3" /> Featured
          </span>
        )}

        {post.workspace && (
          <span className="absolute bottom-3 left-3 z-10 rounded-md bg-black/65 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-bold text-white">
            {post.workspace}
          </span>
        )}

        {mainMedia ? (
          isVideo ? (
            <>
              <video
                src={mainMedia.url}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-amber-500 text-slate-950 shadow-md">
                <Play className="size-3.5 fill-current" />
              </span>
            </>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mainMedia.url}
              alt={mainMedia.fileName || "Campaign preview"}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <FileText className="size-7 text-amber-500/70" />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Editorial Text
            </span>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <p className="text-xs sm:text-[13px] leading-relaxed text-foreground/90 line-clamp-3">
          {post.content}
        </p>

        <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between flex-wrap gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {post.channels.map((ch, idx) => {
              const cfg = PLATFORM_CONFIG[ch.platform];
              if (!cfg) return null;
              const postUrl = getExternalPostUrl(ch.platform, ch.externalPostId);
              const badge = (
                <span
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-bold text-white transition-opacity hover:opacity-90"
                  style={{ background: cfg.bg }}
                  title={ch.accountName}
                >
                  {cfg.icon}
                  <span className="max-w-[105px] truncate">{ch.accountName}</span>
                  {postUrl && <ExternalLink className="size-2.5 opacity-85" />}
                </span>
              );

              return postUrl ? (
                <a
                  key={`${ch.platform}-${idx}`}
                  href={postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {badge}
                </a>
              ) : (
                <span key={`${ch.platform}-${idx}`}>{badge}</span>
              );
            })}
          </div>

          <span className="font-mono text-[10px] text-muted-foreground whitespace-nowrap">
            {formatLandingDate(post.publishedTime, lang)}
          </span>
        </div>
      </div>
    </article>
  );
}
