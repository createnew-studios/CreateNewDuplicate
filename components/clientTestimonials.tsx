"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Review = { quote?: string; name: string; detail?: string };

// Add the remaining clients' approved feedback when it is received.
const reviews: Review[] = [
  {
    "quote": "Great job!! 10/10 would recommend. Can't wait to work more with him. Did exactly what I asked and took the time to get to know my vision for the project. He even did multiple revisions to make sure I was happy. Could not be more pleased with this work!",
    "name": "cenglish972",
    "detail": "On Fiverr"
  },
  {
    "quote": "Professional and fast!",
    "name": "alextamas2024",
    "detail": "On Fiverr"
  },
  {
    "quote": "very good work, and active communication",
    "name": "alilmi",
    "detail": "On Fiverr"
  },
  {
    "quote": "Great experience everything delivered on time and with details.",
    "name": "kosmet",
    "detail": "On Fiverr"
  },
  {
    "name": "Hasnain",
    "detail": "TopQuest"
  },
  {
    "name": "Gabriel Villaret",
    "detail": "La Minute Géographie"
  },
  {
    "name": "Shabaaz",
    "detail": "Glore"
  },
  {
    "name": "Geo Vantra",
    "detail": "YouTube"
  },
  {
    "name": "Lifemap Insights",
    "detail": "YouTube"
  },
  {
    "name": "Atlanta Track Club",
    "detail": "YouTube"
  },
  {
    "name": "Unmapped Geography",
    "detail": "YouTube"
  },
  {
    "name": "Talk Of The Globe",
    "detail": "YouTube"
  },
  {
    "name": "The Hidden Atlas",
    "detail": "YouTube"
  }
];

const cardClass =
  "w-[85%] max-w-[450px] rounded-xl border border-[#A9C0BB]/20 bg-[#10343A] p-5 shadow-xl sm:p-6";

function ReviewContent({ item }: { item: Review }) {
  return (
    <>
      {item.quote ? (
        <blockquote className="break-words text-lg font-medium leading-[1.5] md:text-[19px]">
          {item.quote}
        </blockquote>
      ) : (
        <p className="text-lg font-medium leading-[1.5] text-[#A9C0BB]" aria-label="Review pending">
          Feedback coming soon
        </p>
      )}
      <div className="mt-4 border-t border-[#A9C0BB]/20 pt-3 text-xs leading-snug">
        <p className="font-semibold text-[#F4EFE6]">{item.name}</p>
        {item.detail && (
          <p className="mt-0.5 font-normal text-[#A9C0BB]">{item.detail}</p>
        )}
      </div>
    </>
  );
}

export default function ClientTestimonials() {
  const [index, setIndex] = useState(0);
  const [stageHeight, setStageHeight] = useState<number | null>(null);
  const measurementRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const move = (direction: number) =>
    setIndex((current) => (current + direction + reviews.length) % reviews.length);

  // The invisible, in-flow copy measures the active review at its real width.
  // This keeps the stage responsive and lets short and long reviews size naturally.
  useEffect(() => {
    const measurement = measurementRef.current;
    if (!measurement) return;
    const update = () => setStageHeight(Math.ceil(measurement.getBoundingClientRect().height));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(measurement);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[#071E23] px-6 py-20 text-[#F4EFE6]"
      aria-label="Client testimonials"
    >
      <div className="mx-auto max-w-7xl">
        <div data-reveal="up" className="flex items-end justify-between gap-4">
          <div>
            <p className="mb-4 text-sm text-[#A9C0BB]">• Client testimonials</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              What clients <span className="text-[#A9C0BB]">say.</span>
            </h2>
          </div>
          <div className="flex gap-2">
            {[-1, 1].map((direction) => (
              <button
                key={direction}
                onClick={() => move(direction)}
                aria-label={direction < 0 ? "Previous review" : "Next review"}
                className="rounded-full border border-[#A9C0BB]/30 bg-[#10343A] p-3 hover:bg-[#FFD3AE] hover:text-[#071E23]"
              >
                {direction < 0 ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          data-reveal="fade"
          data-reveal-delay="1"
          className="relative mt-8 [perspective:1000px]"
          initial={false}
          animate={stageHeight === null ? undefined : { height: stageHeight }}
          transition={reduced ? { duration: 0 } : { duration: 0.38, ease: "easeInOut" }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            }
          }}
          tabIndex={0}
          aria-label="Review carousel"
        >
          <div ref={measurementRef} className="invisible pointer-events-none py-8" aria-hidden="true">
            <div className={cardClass + " mx-auto"}>
              <ReviewContent item={reviews[index]} />
            </div>
          </div>

          {reviews.map((item, i) => {
            let d = (i - index + reviews.length) % reviews.length;
            if (d > reviews.length / 2) d -= reviews.length;
            const a = Math.abs(d);

            return (
              <motion.div
                key={i}
                initial={false}
                animate={{
                  x: d === 0 ? "0%" : Math.sign(d) * (95 + (a - 1) * 48) + "%",
                  scale: a === 0 ? 1 : Math.max(0.32, 0.64 - (a - 1) * 0.13),
                  rotateY: d === 0 ? 0 : -Math.sign(d) * 42,
                  opacity: a === 0 ? 1 : a > 3 ? 0 : Math.max(0.08, 0.65 - a * 0.15),
                }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 110, damping: 22 }}
                style={{ zIndex: 10 - a }}
                className={cardClass + " absolute inset-0 m-auto h-fit"}
                aria-hidden={d !== 0}
                data-active-review={d === 0 ? "true" : undefined}
                onClick={() => setIndex(i)}
              >
                <ReviewContent item={item} />
              </motion.div>
            );
          })}

          <motion.div
            className="absolute inset-0 z-20 touch-pan-y"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 40) move(info.offset.x < 0 ? 1 : -1);
            }}
            aria-hidden="true"
          />
        </motion.div>

        <p className="text-center text-xs text-[#A9C0BB]" aria-live="polite">
          {index + 1} / {reviews.length}
        </p>
      </div>
    </section>
  );
}
