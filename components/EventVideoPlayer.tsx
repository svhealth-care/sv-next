"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import type { EventVideo } from "@/lib/events";

type EventVideoPlayerProps = {
  video: EventVideo;
  className?: string;
  videoClassName?: string;
};

export function EventVideoPlayer({
  video,
  className,
  videoClassName,
}: EventVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(containerRef, { amount: 0.4, once: false });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (reduceMotion) {
      el.pause();
      return;
    }

    if (inView) {
      el.muted = true;
      void el.play().catch(() => {
        // Autoplay can still be blocked; controls remain available.
      });
      return;
    }

    el.pause();
  }, [inView, reduceMotion]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-full overflow-hidden rounded-[22px] border border-white/15 bg-navy-deep shadow-[0_18px_50px_rgba(6,23,43,0.28)]",
        className,
      )}
    >
      <video
        ref={videoRef}
        className={cn(
          "h-full w-full object-cover",
          videoClassName,
        )}
        controls
        autoPlay
        playsInline
        muted
        loop
        preload="auto"
        poster={video.poster}
        aria-label={video.title}
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-navy-deep/55 to-transparent"
      />
    </div>
  );
}
