"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import MediaModal from "./MediaModal";

// ==================== THUMBNAIL DATA ====================
// Keep matching WebP filenames in public/geographyThumbnails/preview and /full.
// Preview files are lightweight 640 × 360 copies; full files retain original quality.
// Array order determines the visible “Geography Thumbnail 1, 2, ...” labels.
const thumbnails = [
  { slug: "geography-thumbnail-01", title: "Aral Sea" },
  { slug: "geography-thumbnail-02", title: "China’s Big Gamble" },
  { slug: "geography-thumbnail-03", title: "Did Hungary Really Change?" },
  { slug: "geography-thumbnail-04", title: "Indiana Is Insane" },
  { slug: "geography-thumbnail-05", title: "Argentina Is Extreme" },
  { slug: "geography-thumbnail-06", title: "North Korea – Red Map" },
  { slug: "geography-thumbnail-07", title: "North Korea – Orange Map" },
  { slug: "geography-thumbnail-08", title: "Italy’s UNESCO Sites" },
  { slug: "geography-thumbnail-09", title: "France" },
  { slug: "geography-thumbnail-10", title: "Egypt – 97% Empty" },
  { slug: "geography-thumbnail-11", title: "The First World War" },
  { slug: "geography-thumbnail-12", title: "Second World War" },
  { slug: "geography-thumbnail-13", title: "Lake Victoria" },
  { slug: "geography-thumbnail-14", title: "Iran – Orange Map" },
  { slug: "geography-thumbnail-15", title: "Iran – Green Map" },
  { slug: "geography-thumbnail-16", title: "America" },
  { slug: "geography-thumbnail-17", title: "Japan" },
  { slug: "geography-thumbnail-18", title: "Five Regions of Asia" },
  { slug: "geography-thumbnail-19", title: "Uruguay" },
];

// ==================== CAROUSEL SETTINGS ====================
const assetRoot = "/geographyThumbnails";
const speed = 42; // CSS pixels per second; higher = faster right-to-left movement.
const manualPauseMs = 1200; // Resume after manual browsing settles.
const thumbnailLabel = (index: number) => `Geography Thumbnail ${index + 1}`;

// Rebase into the middle copy to keep the loop seamless.
const wrap = (position: number, width: number) =>
  width + ((position % width + width) % width);

const buttonStyle =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white md:h-12 md:w-12";

// ==================== GALLERY COMPONENT ====================
export default function GeographyThumbnails() {
  // Track references and interaction state; the active image also pauses autoplay.
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number; start: number; moved: boolean; mouse: boolean } | null>(null);
  const suppressClick = useRef(false);
  const manualUntil = useRef(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : thumbnails[activeIndex];

  // The three identical groups allow scrolling across either seam. The
  // middle group is the only copy in the sequential keyboard tab order.
  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    const section = sectionRef.current;
    if (!track || !group || !section) return;

    let width = group.getBoundingClientRect().width;
    track.scrollLeft = Math.round(width);
    // Preserve the relative scroll position when card widths change.
    const resize = new ResizeObserver(() => {
      const nextWidth = group.getBoundingClientRect().width;
      if (nextWidth && width && nextWidth !== width) {
        const fraction = ((track.scrollLeft % width) + width) % width / width;
        track.scrollLeft = Math.round(nextWidth * (1 + fraction));
      }
      width = nextWidth;
    });
    resize.observe(group);

    // Avoid animating when the gallery is outside the viewport.
    let visible = true;
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(track);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover)");
    let frame = 0;
    let last = 0;
    let remainder = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      // Pause for hovering, keyboard interaction, manual browsing, reduced motion,
      // and any open Works media modal (including the full-resolution image).
      const isPaused =
        section.dataset.autoplay === "paused" ||
        reduced.matches || !visible || document.hidden ||
        (hover.matches && section.matches(":hover")) ||
        (section.contains(document.activeElement) && document.activeElement?.matches(":focus-visible")) ||
        gesture.current !== null || now < manualUntil.current ||
        document.querySelector("[data-work-media-modal]") !== null;

      if (!isPaused && width > track.clientWidth) {
        remainder += dt * speed / 1000;
        const pixels = Math.floor(remainder);
        if (pixels) {
          remainder -= pixels;
          // Increasing scrollLeft moves the cards visually from right to left.
          const next = track.scrollLeft + pixels;
          track.scrollLeft = Math.round(wrap(next, width));
        }
      } else {
        remainder = 0;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
    };
  }, []);

  // ==================== MANUAL BROWSING ====================
  // Arrow controls scroll by most of the visible gallery width.
  const browse = (direction: number) => {
    const track = trackRef.current;
    const width = groupRef.current?.getBoundingClientRect().width;
    if (!track || !width) return;
    manualUntil.current = performance.now() + manualPauseMs;
    track.scrollLeft = Math.round(wrap(track.scrollLeft, width));
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  // Mouse dragging uses pointer capture; touch swiping remains native.
  const startGesture = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      start: event.currentTarget.scrollLeft,
      moved: false,
      mouse: event.pointerType === "mouse",
    };
  };

  const moveGesture = (event: PointerEvent<HTMLDivElement>) => {
    const current = gesture.current;
    if (!current || current.id !== event.pointerId || !current.mouse) return;
    const delta = event.clientX - current.x;
    // A small movement threshold prevents accidental dragging on ordinary clicks.
    if (!current.moved && Math.abs(delta) < 6) return;
    if (!current.moved) {
      current.moved = true;
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    event.currentTarget.scrollLeft = current.start - delta;
  };

  const finishGesture = (event: PointerEvent<HTMLDivElement>) => {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    manualUntil.current = performance.now() + manualPauseMs;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <>
      <section
        ref={sectionRef}
        data-autoplay={active !== null ? "paused" : "playing"}
        className="border-t border-white/10 py-7 md:py-9"
        aria-label="Geography Thumbnails"
      >
        {/* Section heading — same typography and spacing as the other Works galleries. */}
        <div data-reveal="up" data-reveal-on-load className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight md:text-3xl">Geography Thumbnails</h2>
            <p className="mt-2 text-sm text-white/40">Custom-designed thumbnails for geography, history and documentaries.</p>
          </div>
          {/* Manual navigation arrows — autoplay otherwise runs automatically. */}
          <div className="flex shrink-0 gap-2">
            <button type="button" className={buttonStyle} aria-label="Browse previous thumbnails" onClick={() => browse(-1)}>
              <ChevronLeft size={21} />
            </button>
            <button type="button" className={buttonStyle} aria-label="Browse next thumbnails" onClick={() => browse(1)}>
              <ChevronRight size={21} />
            </button>
          </div>
        </div>
        {/* Infinite track — preview images only. Scroll momentum delays autoplay;
            captured drags suppress accidental preview clicks. */}
        <div
          ref={trackRef}
          data-reveal="up"
          data-reveal-on-load
          data-reveal-delay="1"
          className="flex select-none overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onPointerDown={startGesture}
          onPointerMove={moveGesture}
          onPointerUp={finishGesture}
          onPointerCancel={finishGesture}
          onLostPointerCapture={finishGesture}
          onPointerLeave={(event) => {
            if (gesture.current?.mouse && !event.currentTarget.hasPointerCapture(event.pointerId)) finishGesture(event);
          }}
          onWheel={() => { manualUntil.current = performance.now() + manualPauseMs; }}
          onScroll={() => {
            if (performance.now() < manualUntil.current) manualUntil.current = performance.now() + manualPauseMs;
          }}
          onClickCapture={(event) => {
            if (suppressClick.current && event.detail !== 0) {
              event.preventDefault();
              event.stopPropagation();
              suppressClick.current = false;
            }
          }}
        >
          {[0, 1, 2].map((copy) => (
            <div
              key={copy}
              ref={copy === 1 ? groupRef : undefined}
              className="flex shrink-0 gap-4 pr-4 md:gap-5 md:pr-5"
              aria-hidden={copy !== 1 ? true : undefined}
            >
              {thumbnails.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  tabIndex={copy === 1 ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${thumbnailLabel(index)}: ${item.title} in full quality`}
                  className="group relative aspect-video w-[min(80vw,360px)] shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-[#252525] text-left focus-visible:outline-2 focus-visible:outline-white sm:w-[min(44vw,420px)] lg:w-[min(30vw,500px)]"
                >
                  {/* Lightweight thumbnail image */}
                  <Image
                    src={`${assetRoot}/preview/${item.slug}.webp`}
                    alt={item.title}
                    fill
                    unoptimized
                    draggable={false}
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 44vw, 30vw"
                    className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  {/* Dark gradient and numbered card title, matching the video galleries. */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 md:p-5">
                    <h3 className="text-sm font-semibold leading-snug text-white md:text-lg">{thumbnailLabel(index)}</h3>
                  </div>
                  {/* Expand icon on hover or keyboard focus */}
                  <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/35 p-3 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize size={18} />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>
      {/* Full-resolution modal — only requested image is loaded. */}
      {active && activeIndex !== null && (
        <MediaModal
          title={thumbnailLabel(activeIndex)}
          onClose={() => setActiveIndex(null)}
          onPrevious={() => setActiveIndex((i) => i === null ? null : (i + thumbnails.length - 1) % thumbnails.length)}
          onNext={() => setActiveIndex((i) => i === null ? null : (i + 1) % thumbnails.length)}
          hasPrevious
          hasNext
        >
          {/* Keep the title below the image so the artwork remains unobstructed. */}
          <div className="flex w-full flex-col bg-[#111111]">
            <div className="relative aspect-video w-full bg-black">
              <Image
                key={active.slug}
                src={`${assetRoot}/full/${active.slug}.webp`}
                alt={active.title}
                fill
                unoptimized
                loading="eager"
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {/* Preview caption and image counter */}
            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 md:px-5 md:py-4">
              <h3 className="text-sm font-semibold md:text-lg">{thumbnailLabel(activeIndex)}</h3>
              <span className="shrink-0 text-xs text-white/60">{activeIndex + 1} / {thumbnails.length}</span>
            </div>
          </div>
        </MediaModal>
      )}
    </>
  );
}
