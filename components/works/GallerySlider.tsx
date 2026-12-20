
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Maximize,
} from "lucide-react";

// ==================== TYPES ====================

export type GalleryItem = {
  title: string;
  poster?: string;
  video?: string;
  preview?: string;
  url?: string;
  placeholder?: boolean;
};

type GallerySliderProps = {
  title: string;
  description?: string;
  items: GalleryItem[];
  vertical?: boolean;
  onSelect: (index: number) => void;
};

// ==================== COMPONENT ====================

export default function GallerySlider({
  title,
  description,
  items,
  vertical = false,
  onSelect,
}: GallerySliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Check whether the carousel can scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateScroll = () => {
      setCanScrollLeft(track.scrollLeft > 5);

      setCanScrollRight(
        track.scrollLeft + track.clientWidth <
          track.scrollWidth - 5
      );
    };

    updateScroll();

    track.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    const observer = new ResizeObserver(updateScroll);
    observer.observe(track);

    return () => {
      track.removeEventListener("scroll", updateScroll);
      observer.disconnect();
    };
  }, [items.length]);

  // Play only the visible muted Shorts previews. Off-screen cards don't
  // compete for network bandwidth or video decoding resources.
  useEffect(() => {
    if (!vertical || !trackRef.current) return;
    const previews = Array.from(
      trackRef.current.querySelectorAll<HTMLVideoElement>("video[data-short-preview]")
    );
    const syncPreview = (video: HTMLVideoElement, visible: boolean) => {
      video.dataset.shortPreviewVisible = String(visible);
      if (visible && !document.querySelector("[data-work-media-modal]")) {
        video.muted = true;
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    if (!("IntersectionObserver" in window)) {
      previews.forEach((video) => syncPreview(video, true));
      return () => previews.forEach((video) => video.pause());
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          syncPreview(entry.target as HTMLVideoElement, entry.isIntersecting && entry.intersectionRatio > 0);
        }
      },
      { threshold: [0, 0.01] }
    );
    previews.forEach((video) => observer.observe(video));
    return () => {
      observer.disconnect();
      previews.forEach((video) => video.pause());
    };
  }, [vertical, items.length]);

  // Scroll carousel
  const scroll = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  const arrowStyle =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-25 md:h-12 md:w-12";

  return (
    <section className="border-t border-white/10 py-7 md:py-9">

      {/* Section Heading */}
      <div
        data-reveal={vertical ? undefined : "up"}
        data-reveal-on-load={vertical ? undefined : true}
        className="mb-6 flex items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-xl font-semibold tracking-tight md:text-3xl">
            {title}
          </h2>

          {description && (
            <p className="mt-2 text-sm text-white/40">
              {description}
            </p>
          )}
        </div>

        {/* Carousel Arrows */}
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canScrollLeft}
            aria-label={`Previous ${title}`}
            className={arrowStyle}
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canScrollRight}
            aria-label={`Next ${title}`}
            className={arrowStyle}
          >
            <ChevronRight size={21} />
          </button>
        </div>
      </div>

      {/* Carousel Track */}
      <div
        ref={trackRef}
        data-reveal={vertical ? undefined : "up"}
        data-reveal-on-load={vertical ? undefined : true}
        data-reveal-delay={vertical ? undefined : "1"}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => {
          const isPlaceholder = item.placeholder === true || (vertical && !item.video && !item.url);
          const isVideo = Boolean(item.video || item.url) || isPlaceholder;
          const previewSource = vertical ? item.preview || item.video : item.video;

          return (
            <button
              type="button"
              key={`${item.title}-${index}`}
              onClick={() => onSelect(index)}
              disabled={isPlaceholder}
              aria-label={isPlaceholder ? `${item.title} (video coming soon)` : `${isVideo ? "Play" : "View"} ${item.title}`}
              className={`group relative shrink-0 snap-start overflow-hidden rounded-2xl ${item.placeholder ? "bg-black" : "bg-[#252525]"} text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                vertical
                  ? "aspect-[9/16] w-[44%] sm:w-[30%] lg:w-[calc((100%_-_60px)/4)] xl:w-[calc((100%_-_80px)/5)]"
                  : "aspect-video w-[85%] sm:w-[48%] lg:w-[calc((100%_-_40px)/3)]"
              }`}
            >

              {/* Thumbnail */}
              {item.poster && !(vertical && previewSource) ? (
                <Image
                  src={item.poster}
                  alt={item.title}
                  fill
                  sizes={
                    vertical
                      ? "(max-width: 640px) 44vw, 20vw"
                      : "(max-width: 640px) 85vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : previewSource ? (
                <video
                  src={vertical ? previewSource : `${previewSource}#t=0.1`}
                  poster={vertical ? item.poster : undefined}
                  data-short-preview={vertical ? "" : undefined}
                  loop={vertical}
                  muted
                  playsInline
                  preload={vertical ? "none" : "metadata"}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : null}

              {/* Dark Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />

              {/* Play Button */}
              {isVideo ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-white/30 md:h-16 md:w-16">
                    <Play
                      size={24}
                      fill="currentColor"
                      className="ml-1"
                    />
                  </span>
                </div>
              ) : (
                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 p-3 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize size={18} />
                </span>
              )}

              {/* Card Title */}
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <h3 className="text-sm font-semibold leading-snug text-white md:text-lg">
                  {item.title}
                </h3>
              </div>

            </button>
          );
        })}
      </div>
    </section>
  );
}
