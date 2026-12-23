"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize, Pause, Play } from "lucide-react";
import MediaModal from "./MediaModal";

const thumbnails = [
  { slug: "aral-sea", title: "Aral Sea" },
  { slug: "china", title: "China’s Big Gamble" },
  { slug: "hungary", title: "Did Hungary Really Change?" },
  { slug: "indiana", title: "Indiana Is Insane" },
  { slug: "argentina", title: "Argentina Is Extreme" },
  { slug: "north-korea-red", title: "North Korea – Red Map" },
  { slug: "north-korea-orange", title: "North Korea – Orange Map" },
  { slug: "italy", title: "Italy’s UNESCO Sites" },
  { slug: "france", title: "France" },
  { slug: "egypt", title: "Egypt – 97% Empty" },
  { slug: "first-world-war", title: "The First World War" },
  { slug: "second-world-war", title: "Second World War" },
  { slug: "lake-victoria", title: "Lake Victoria" },
  { slug: "iran-orange", title: "Iran – Orange Map" },
  { slug: "iran-green", title: "Iran – Green Map" },
  { slug: "america", title: "America" },
  { slug: "japan", title: "Japan" },
  { slug: "asia-regions", title: "Five Regions of Asia" },
  { slug: "uruguay", title: "Uruguay" },
];

const assetRoot = "/geographyThumbnails";
const speed = 30; // CSS pixels per second, moving from left to right.
const wrap = (position: number, width: number) =>
  width + ((position % width + width) % width);

const buttonStyle =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white md:h-12 md:w-12";

export default function GeographyThumbnails() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number; start: number; moved: boolean; mouse: boolean } | null>(null);
  const suppressClick = useRef(false);
  const manualUntil = useRef(0);
  const [paused, setPaused] = useState(false);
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
    const resize = new ResizeObserver(() => {
      const nextWidth = group.getBoundingClientRect().width;
      if (nextWidth && width && nextWidth !== width) {
        const fraction = ((track.scrollLeft % width) + width) % width / width;
        track.scrollLeft = Math.round(nextWidth * (1 + fraction));
      }
      width = nextWidth;
    });
    resize.observe(group);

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
          const next = track.scrollLeft - pixels;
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

  const browse = (direction: number) => {
    const track = trackRef.current;
    const width = groupRef.current?.getBoundingClientRect().width;
    if (!track || !width) return;
    manualUntil.current = performance.now() + 1200;
    track.scrollLeft = Math.round(wrap(track.scrollLeft, width));
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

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
    manualUntil.current = performance.now() + 1200;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <>
      <section
        ref={sectionRef}
        data-autoplay={paused || active !== null ? "paused" : "playing"}
        className="border-t border-white/10 py-7 md:py-9"
        aria-label="Geography Thumbnails"
      >
        <div data-reveal="up" data-reveal-on-load className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight md:text-3xl">Geography Thumbnails</h2>
          <div className="flex shrink-0 gap-2">
            <button type="button" className={buttonStyle + " motion-reduce:hidden"} aria-label={paused ? "Resume thumbnail auto-scroll" : "Pause thumbnail auto-scroll"} onClick={() => setPaused(!paused)}>
              {paused ? <Play size={20} /> : <Pause size={20} />}
            </button>
            <button type="button" className={buttonStyle} aria-label="Browse previous thumbnails" onClick={() => browse(-1)}>
              <ChevronLeft size={21} />
            </button>
            <button type="button" className={buttonStyle} aria-label="Browse next thumbnails" onClick={() => browse(1)}>
              <ChevronRight size={21} />
            </button>
          </div>
        </div>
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
          onWheel={() => { manualUntil.current = performance.now() + 1200; }}
          onScroll={() => {
            if (performance.now() < manualUntil.current) manualUntil.current = performance.now() + 1200;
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
                  aria-label={`View ${item.title} in full quality`}
                  className="group relative aspect-video w-[min(80vw,360px)] shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-[#252525] focus-visible:outline-2 focus-visible:outline-white sm:w-[min(44vw,420px)] lg:w-[min(30vw,500px)]"
                >
                  <Image
                    src={`${assetRoot}/preview/${item.slug}.webp`}
                    alt={item.title}
                    fill
                    unoptimized
                    draggable={false}
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 44vw, 30vw"
                    className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/35 p-3 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize size={18} />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </section>
      {active && activeIndex !== null && (
        <MediaModal
          title={active.title}
          onClose={() => setActiveIndex(null)}
          onPrevious={() => setActiveIndex((i) => i === null ? null : (i + thumbnails.length - 1) % thumbnails.length)}
          onNext={() => setActiveIndex((i) => i === null ? null : (i + 1) % thumbnails.length)}
          hasPrevious
          hasNext
        >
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
            <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs text-white backdrop-blur-md">
              {activeIndex + 1} / {thumbnails.length}
            </div>
          </div>
        </MediaModal>
      )}
    </>
  );
}
