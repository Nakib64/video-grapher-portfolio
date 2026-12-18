"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { REEL_CLIPS, type ReelClip } from "@/data/reel";
import { BracketAction } from "./BracketAction";

interface ScreeningRoomModalProps {
  clip: ReelClip | null;
  onClose: () => void;
  onSelectClip: (clip: ReelClip) => void;
}

export function ScreeningRoomModal({
  clip,
  onClose,
  onSelectClip,
}: ScreeningRoomModalProps) {
  const [frameIdx, setFrameIdx] = useState<0 | 1>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentIdx = clip
    ? REEL_CLIPS.findIndex((c) => c.id === clip.id)
    : -1;

  useEffect(() => {
    if (!clip) return;
    window.dispatchEvent(new Event("rafe:lenis-pause"));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && currentIdx !== -1) {
        const next = REEL_CLIPS[(currentIdx + 1) % REEL_CLIPS.length];
        setFrameIdx(0);
        onSelectClip(next);
      } else if (e.key === "ArrowLeft" && currentIdx !== -1) {
        const prev =
          REEL_CLIPS[
            (currentIdx - 1 + REEL_CLIPS.length) % REEL_CLIPS.length
          ];
        setFrameIdx(0);
        onSelectClip(prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.dispatchEvent(new Event("rafe:lenis-resume"));
    };
  }, [clip, currentIdx, onClose, onSelectClip]);

  // Ensure direct HTML5 video playback starts immediately whenever a clip opens
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !clip?.video?.mp4Url) return;
    vid.currentTime = 0;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    }
  }, [clip]);

  if (!clip) return null;

  const hasVimeo = clip.video?.provider === "vimeo" && clip.video.vimeoId;
  const hasMp4 = clip.video?.provider === "mp4" && clip.video.mp4Url;
  const hasYoutube = clip.video?.provider === "youtube" && clip.video.youtubeId;
  const hasVideo = Boolean(hasVimeo || hasMp4 || hasYoutube);

  const stepClip = (dir: -1 | 1) => {
    if (currentIdx === -1) return;
    const next =
      REEL_CLIPS[(currentIdx + dir + REEL_CLIPS.length) % REEL_CLIPS.length];
    setFrameIdx(0);
    onSelectClip(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screening room: ${clip.title}`}
      className="fixed inset-0 z-50 bg-[var(--ground)] text-[var(--ink)] overflow-y-auto"
    >
      <div className="mx-auto min-h-screen max-w-[1320px] px-5 md:px-10 py-6 md:py-10 flex flex-col justify-between gap-8">
        {/* Screening Room Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-[14px] tracking-[0.04em] text-[var(--accent)] tabular-tc">
              {clip.tcIn}
            </span>
            <h2 className="font-display font-bold text-[24px] md:text-[32px] tracking-[-0.02em] text-[var(--ink)]">
              {clip.title}
            </h2>
            <span className="font-mono text-[14px] text-[var(--muted)] tabular-tc">
              {clip.client} · {clip.director} · {clip.runtime} · {clip.year}
            </span>
          </div>

          <BracketAction
            variant="secondary"
            onClick={onClose}
            aria-label="Close screening room"
          >
            CLOSE
          </BracketAction>
        </div>

        {/* Cinema Gate Stage */}
        <div className="mx-auto w-full max-w-[980px] flex flex-col gap-4">
          <div className="relative aspect-video w-full bg-[#000000] border border-[var(--line)] overflow-hidden">
            {hasVimeo ? (
              <iframe
                key={clip.id}
                src={`https://player.vimeo.com/video/${clip.video!.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1&color=F0B54A`}
                title={`${clip.title} video`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : hasYoutube ? (
              <iframe
                key={clip.id}
                src={`https://www.youtube-nocookie.com/embed/${clip.video!.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={`${clip.title} video`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : hasMp4 ? (
              <video
                ref={videoRef}
                key={clip.id}
                src={clip.video!.mp4Url}
                poster={clip.stillPrimary}
                controls
                autoPlay
                playsInline
                loop
                className="absolute inset-0 h-full w-full object-contain bg-[#000000]"
              />
            ) : (
              <Image
                src={frameIdx === 0 ? clip.stillPrimary : clip.stillSecondary}
                alt={frameIdx === 0 ? clip.altPrimary : clip.altSecondary}
                fill
                unoptimized
                loading="eager"
                sizes="(max-width: 768px) 100vw, 1320px"
                className="object-cover rounded-none"
              />
            )}
          </div>

          {/* Cut Controls & Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 items-start">
            <div className="lg:col-span-7 flex flex-col gap-2">
              <p className="font-sans text-[16px] leading-[1.6] text-[var(--ink)]">
                {clip.cutSummary}
              </p>
              <p className="font-mono text-[14px] tracking-[0.04em] text-[var(--muted)]">
                {clip.deliverables}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
              {!hasVideo ? (
                <BracketAction
                  variant="primary"
                  onClick={() => setFrameIdx((prev) => (prev === 0 ? 1 : 0))}
                >
                  {frameIdx === 0 ? "CUT TO FRAME 02" : "CUT TO FRAME 01"}
                </BracketAction>
              ) : null}
              <BracketAction variant="secondary" onClick={() => stepClip(-1)}>
                PREV CUT
              </BracketAction>
              <BracketAction variant="secondary" onClick={() => stepClip(1)}>
                NEXT CUT
              </BracketAction>
            </div>
          </div>
        </div>

        {/* Footer Timecode Line */}
        <div className="border-t border-[var(--line)] pt-4 flex items-center justify-between font-mono text-[14px] text-[var(--muted)] tabular-tc">
          <span>SCREENING ROOM · SOHO</span>
          <span>
            {clip.tcIn} · {clip.tcOut}
          </span>
        </div>
      </div>
    </div>
  );
}
