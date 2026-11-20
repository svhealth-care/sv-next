"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { EventVideoPlayer } from "@/components/EventVideoPlayer";
import { cn } from "@/lib/cn";
import type { EventImage, EventVideo } from "@/lib/events";

type EventMediaShowcaseProps = {
  images: EventImage[];
  title: string;
  video?: EventVideo;
};

export function EventMediaShowcase({
  images,
  title,
  video,
}: EventMediaShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + 1) % images.length;
    });
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showNext, showPrev]);

  const activeImage = activeIndex !== null ? images[activeIndex] : null;
  const leftPhotos = images.slice(0, Math.ceil(images.length / 2));
  const rightPhotos = images.slice(Math.ceil(images.length / 2));

  return (
    <>
      {video ? (
        <div className="overflow-hidden rounded-[28px] border border-line bg-white p-3 shadow-[0_18px_50px_rgba(15,41,68,0.08)] sm:p-4">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_minmax(0,0.9fr)] lg:gap-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4">
              {leftPhotos.map((image, index) => (
                <PhotoTile
                  key={image.src}
                  image={image}
                  index={index}
                  total={images.length}
                  onOpen={() => setActiveIndex(index)}
                  className="lg:min-h-[220px]"
                />
              ))}
            </div>

            <div className="relative order-first min-h-[420px] lg:order-none lg:min-h-[520px]">
              <EventVideoPlayer
                video={video}
                className="absolute inset-0"
                videoClassName="object-cover"
              />
              <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy/55 px-3 py-1.5 text-[11px] font-bold tracking-[0.04em] text-white uppercase backdrop-blur-md">
                <Play size={12} fill="currentColor" aria-hidden="true" />
                Highlights
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4">
              {rightPhotos.map((image, index) => {
                const absoluteIndex = leftPhotos.length + index;
                return (
                  <PhotoTile
                    key={image.src}
                    image={image}
                    index={absoluteIndex}
                    total={images.length}
                    onOpen={() => setActiveIndex(absoluteIndex)}
                    className="lg:min-h-[220px]"
                  />
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {images.map((image, index) => {
            const portrait = image.height >= image.width;
            return (
              <div key={image.src} className="mb-4 break-inside-avoid">
                <PhotoTile
                  image={image}
                  index={index}
                  total={images.length}
                  onOpen={() => setActiveIndex(index)}
                  imageClassName={
                    portrait ? "min-h-70 h-auto" : "min-h-45 h-auto"
                  }
                />
              </div>
            );
          })}
        </div>
      )}

      {mounted && activeImage
        ? createPortal(
            <div
              className="fixed inset-0 z-200 flex items-center justify-center bg-ink/85 p-3 backdrop-blur-sm sm:p-6"
              role="presentation"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl flex-col items-center sm:max-h-[calc(100dvh-3rem)]"
                onMouseDown={(event) => event.stopPropagation()}
              >
                <h2 id={titleId} className="sr-only">
                  {title} photo gallery
                </h2>

                <button
                  type="button"
                  onClick={close}
                  className="absolute right-0 top-0 z-50 grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-label="Close gallery"
                >
                  <X size={18} aria-hidden="true" />
                </button>

                <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-0 z-40 grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-2"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>

                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    sizes="92vw"
                    className="max-h-[min(78dvh,900px)] w-auto max-w-full rounded-2xl object-contain shadow-card"
                    priority
                  />

                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-0 z-40 grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-2"
                    aria-label="Next photo"
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-center text-sm font-semibold text-white/80">
                  {(activeIndex ?? 0) + 1} / {images.length}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

type PhotoTileProps = {
  image: EventImage;
  index: number;
  total: number;
  onOpen: () => void;
  className?: string;
  imageClassName?: string;
};

function PhotoTile({
  image,
  index,
  total,
  onOpen,
  className,
  imageClassName,
}: PhotoTileProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[20px] border border-line bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
      aria-label={`Open photo ${index + 1} of ${total}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 1024px) 45vw, 22vw"
        className={cn(
          "h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
          imageClassName ?? "aspect-3/4 min-h-[180px]",
        )}
      />
      <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100 motion-reduce:transition-none" />
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.03em] text-ink opacity-0 transition group-hover:opacity-100 motion-reduce:opacity-100">
        {index + 1}/{total}
      </span>
    </button>
  );
}
