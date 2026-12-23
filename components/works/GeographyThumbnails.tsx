"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import MediaModal from "./MediaModal";

// ==================== THUMBNAIL DATA ====================
// Keep matching WebP filenames in public/geographyThumbnails/preview and /full.
// Preview files are lightweight 640 × 360 copies; full files retain original quality.
// Array order determines browsing order; descriptive titles are used for accessibility.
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
  { slug: "geography-thumbnail-20", title: "Gaza Strip" },
  { slug: "geography-thumbnail-21", title: "28 Geography Facts" },
  { slug: "geography-thumbnail-22", title: "Tennessee" },
  { slug: "geography-thumbnail-23", title: "Transnistria" },
  { slug: "geography-thumbnail-24", title: "Canada" },
  { slug: "geography-thumbnail-25", title: "15 Geography Facts" },
  { slug: "geography-thumbnail-26", title: "Alaska" },
  { slug: "geography-thumbnail-27", title: "Michigan" },
  { slug: "geography-thumbnail-28", title: "Transylvania" },
  { slug: "geography-thumbnail-29", title: "Virginia" },
];

// ==================== CAROUSEL SETTINGS ====================
const assetRoot = "/geographyThumbnails";
const speed = 48; // CSS pixels per second; higher = faster right-to-left movement.
const manualPauseMs = 1200; // Resume after manual browsing settles.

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
  const stripRef = useRef<HTMLDivElement>(null);
  const settleAutoRef = useRef<() => void>(() => {});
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
    const strip = stripRef.current;
    const section = sectionRef.current;
    if (!track || !group || !strip || !section) return;

    let width = group.getBoundingClientRect().width;
    let viewportWidth = track.clientWidth;
    let origin = 0;
    let offset = 0;
    let moving = false;
    track.scrollLeft = Math.round(width);

    // Native scrolling is reserved for manual interaction. During autoplay,
    // translate the strip by fractional pixels for smooth compositor motion.
    const paint = () => {
      strip.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    // Transfer the current visual position back to the native scroll track
    // when pausing, so drag, swipe, arrows and focus begin at the same spot.
    const settleAuto = () => {
      if (!moving) return;
      const position = track.scrollLeft + offset;
      strip.style.transform = "";
      strip.style.willChange = "";
      offset = 0;
      moving = false;
      track.scrollLeft = Math.round(width > 0 ? wrap(position, width) : position);
    };
    settleAutoRef.current = settleAuto;
    // Preserve the relative scroll position when card widths change.
    const resize = new ResizeObserver(() => {
      viewportWidth = track.clientWidth;
      const nextWidth = group.getBoundingClientRect().width;
      if (nextWidth && width && nextWidth !== width) {
        const position = track.scrollLeft + offset;
        const fraction = ((position % width) + width) % width / width;
        settleAuto();
        track.scrollLeft = Math.round(nextWidth * (1 + fraction));
      }
      width = nextWidth;
    });
    resize.observe(group);
    resize.observe(track);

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

      if (!isPaused && width > viewportWidth) {
        if (!moving) {
          // Normalize once at the beginning of an automatic run.
          track.scrollLeft = Math.round(wrap(track.scrollLeft, width));
          origin = track.scrollLeft;
          strip.style.willChange = "transform";
          moving = true;
        }

        // Retain fractional motion every frame rather than rounding to whole
        // scroll pixels, which causes a stop-start appearance at low speeds.
        offset += dt * speed / 1000;
        const position = origin + offset;
        if (position >= 2 * width) {
          // The identical neighboring group makes the rebase visually seamless.
          // Keep the subpixel remainder instead of losing it at the loop seam.
          const next = wrap(position, width);
          track.scrollLeft = Math.floor(next);
          origin = track.scrollLeft;
          offset = next - origin;
        }
        paint();
      } else {
        settleAuto();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      settleAuto();
      settleAutoRef.current = () => {};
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
    settleAutoRef.current();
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
    settleAutoRef.current();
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
          onWheel={() => {
            settleAutoRef.current();
            manualUntil.current = performance.now() + manualPauseMs;
          }}
          onFocusCapture={(event) => {
            if (event.target.matches(":focus-visible")) settleAutoRef.current();
          }}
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
          {/* One transformable strip contains three identical groups for the loop. */}
          <div ref={stripRef} className="flex shrink-0">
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
                    aria-label={`View ${item.title} in full quality`}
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
                    {/* Subtle bottom shading; the artwork remains free of extra labels. */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    {/* Expand icon on hover or keyboard focus */}
                    <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/35 p-3 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize size={18} />
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Full-resolution modal — only requested image is loaded. */}
      {active && activeIndex !== null && (
        <MediaModal
          title={active.title}
          onClose={() => setActiveIndex(null)}
          onPrevious={() => setActiveIndex((i) => i === null ? null : (i + thumbnails.length - 1) % thumbnails.length)}
          onNext={() => setActiveIndex((i) => i === null ? null : (i + 1) % thumbnails.length)}
          hasPrevious
          hasNext
        >
          {/* Keep the artwork unobstructed in the full-resolution preview. */}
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
            {/* Minimal image counter, outside the artwork. */}
            <div className="flex justify-center border-t border-white/10 px-4 py-2.5">
              <span className="text-xs text-white/60">{activeIndex + 1} / {thumbnails.length}</span>
            </div>
          </div>
        </MediaModal>
      )}
    </>
  );
}
