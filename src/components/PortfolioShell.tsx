"use client";

import { useEffect, useState } from "react";
import { REEL_CLIPS, type ReelClip } from "@/data/reel";
import { ScreeningRoomModal } from "./ScreeningRoomModal";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { WebGLAmbientField } from "./WebGLAmbientField";

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [screeningClip, setScreeningClip] = useState<ReelClip | null>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ clipId: string }>;
      const match = REEL_CLIPS.find((c) => c.id === custom.detail.clipId);
      if (match) {
        setScreeningClip(match);
      }
    };
    window.addEventListener("rafe:open-screening", handler);
    return () => window.removeEventListener("rafe:open-screening", handler);
  }, []);

  return (
    <SmoothScrollProvider>
      <WebGLAmbientField />
      <div className="relative z-10">{children}</div>
      <ScreeningRoomModal
        clip={screeningClip}
        onClose={() => setScreeningClip(null)}
        onSelectClip={(next) => setScreeningClip(next)}
      />
    </SmoothScrollProvider>
  );
}
