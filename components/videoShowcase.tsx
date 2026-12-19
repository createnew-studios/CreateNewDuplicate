
"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";

type VideoItem = {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
  youtubeUrl: string;
  poster?: string;
};

const VIDEOS: VideoItem[] = [
  {
    id: "adobe",
    title: "Adobe",
    description: "Transforming complex product stories into engaging visual experiences.",
    videoSrc: "/videoEditingService/project1.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=wYlIIqKtxz8",
  },
  {
    id: "ozlo",
    title: "Ozlo",
    description: "Defining motion language and social-first storytelling for a growing consumer brand.",
    videoSrc: "/videoEditingService/project1.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=wYlIIqKtxz8",
  },
  {
    id: "elemis",
    title: "Elemis",
    description: "Delivering large-scale campaign content while shaping social storytelling for a global beauty brand.",
    videoSrc: "/videoEditingService/project1.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=wYlIIqKtxz8",
  },
  {
    id: "spanx",
    title: "Spanx",
    description: "Creating scalable creative systems for high-volume product marketing and seasonal campaigns.",
    videoSrc: "/videoEditingService/project1.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=wYlIIqKtxz8",
  },
  {
    id: "mograph",
    title: "Mothers of Mograph",
    description: "Building community, visibility, and support for mothers working in motion design.",
    videoSrc: "/videoEditingService/project1.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=wYlIIqKtxz8",
  },
  {
    id: "studio-reel",
    title: "Studio Reel",
    description: "A cut of recent motion work across brand, product, and social.",
    videoSrc: "/videoEditingService/project1.mp4",
    youtubeUrl: "https://www.youtube.com/watch?v=wYlIIqKtxz8",
  },
];

const PER_PAGE = 3;
const PAGE_COUNT = Math.ceil(VIDEOS.length / PER_PAGE);
const GAP = "1.25rem";

/* -------------------------------------------------------------------------- */
/* Video card                                                                 */
/* -------------------------------------------------------------------------- */

const VideoCard = memo(function VideoCard({
  video,
  active,
}: {
  video: VideoItem;
  active: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active && !reduceMotion) el.play().catch(() => {});
    else el.pause();
  }, [active, reduceMotion]);

  return (
    <a
      href={video.youtubeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${video.title} in full quality (opens in a new tab)`}
      className="group block flex-none snap-start
                 w-[82%] sm:w-[60%]
                 md:w-[calc((100%-2*1.25rem)/3)]
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD3AE]"
    >
      <div className="relative aspect-video overflow-hidden bg-[#10343A]">
        <video
          ref={ref}
          src={`${video.videoSrc}#t=0.1`}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out
                     group-hover:scale-[1.04] motion-reduce:transition-none"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E23]/60 via-transparent to-transparent
                     opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <span
          aria-hidden
          className="absolute right-3 top-3 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full
                     bg-[#FFD3AE]/95 text-[#071E23] opacity-0 backdrop-blur transition-all duration-300
                     group-hover:translate-y-0 group-hover:opacity-100"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </span>
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-medium uppercase tracking-tight text-[#F4EFE6]">
          {video.title}
        </h3>
        <p className="mt-1 max-w-[34ch] text-lg leading-snug text-[#A9C0BB]">
          {video.description}
        </p>
      </div>
    </a>
  );
});

/* -------------------------------------------------------------------------- */
/* Arrow button                                                               */
/* -------------------------------------------------------------------------- */

function ArrowButton({
  direction,
  visible,
  onClick,
}: {
  direction: "prev" | "next";
  visible: boolean;
  onClick: () => void;
}) {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!visible}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label={isPrev ? "Show previous videos" : "Show next videos"}
      className={`pointer-events-auto absolute top-1/2 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center
                  rounded-full border border-[#A9C0BB]/30 bg-[#10343A]/90 text-[#F4EFE6] backdrop-blur-md
                  transition-all duration-300 ease-out
                  hover:scale-105 hover:border-[#FFD3AE] hover:bg-[#FFD3AE] hover:text-[#071E23]
                  active:scale-95
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD3AE]
                  ${isPrev ? "left-3" : "right-3"}
                  ${visible ? "opacity-100" : "pointer-events-none invisible scale-90 opacity-0"}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${isPrev ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

type VideoShowcaseProps = {
  id?: string;
  className?: string;
};

export default function VideoShowcase({
  id,
  className = "",
}: VideoShowcaseProps) {
  const [page, setPage] = useState(0);

  const goNext = useCallback(
    () => setPage((p) => Math.min(p + 1, PAGE_COUNT - 1)),
    []
  );

  const goPrev = useCallback(
    () => setPage((p) => Math.max(p - 1, 0)),
    []
  );

  const translate = `calc(${page * -100}% - ${page} * ${GAP})`;

  return (
    <section
      id={id}
      className={`bg-[#071E23] px-5 py-16 text-[#F4EFE6] md:px-5 ${className}`}
    >
      <div className="mx-auto max-w-[1600px]">
        <header className="mb-8 flex items-end justify-between">
          <h2 className="text-5xl font-medium uppercase leading-none tracking-tighter text-[#F4EFE6] md:text-6xl">
            Selected Works
          </h2>
        </header>

        <div className="relative">
          <div className="snap-x snap-mandatory overflow-x-auto md:snap-none md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              className="flex gap-5 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]
                         will-change-transform motion-reduce:transition-none
                         md:[transform:translateX(var(--x))]"
              style={{ "--x": translate } as React.CSSProperties}
            >
              {VIDEOS.map((video, i) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  active={Math.floor(i / PER_PAGE) === page}
                />
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute left-0 top-0 hidden w-full md:block">
            <div aria-hidden className="invisible aspect-video w-[calc((100%-2*1.25rem)/3)]" />
            <ArrowButton direction="prev" visible={page > 0} onClick={goPrev} />
            <ArrowButton direction="next" visible={page < PAGE_COUNT - 1} onClick={goNext} />
          </div>
        </div>
      </div>
    </section>
  );
}
