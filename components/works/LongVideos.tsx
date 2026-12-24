
"use client";

import { useState } from "react";
import {
  Youtube,
  ArrowUpRight,
} from "lucide-react";

import GallerySlider from "./GallerySlider";
import MediaModal from "./MediaModal";

// ==================== TYPES ====================

type LongVideo = {
  title: string;
  poster: string;
  url: string;
  placeholder?: boolean;
};

type LongVideosProps = {
  title?: string;
  description?: string;
  videos?: LongVideo[];
};

// ==================== VIDEO DATA ====================

// Add or remove your YouTube videos here
const longVideos: LongVideo[] = [
  {
    title: "La frontière la plus dangereuse d’Europe se trouve en Afrique",
    poster: "/longVideos/gabriel-border.jpg",
    url: "https://youtu.be/BcffUpDw7_Q",
  },
  {
    title: "35 Years Left: The Truth About the U.S. Water Shortage",
    poster: "/longVideos/glore-water-shortage.jpg",
    url: "https://youtu.be/VbqgUB5hdr8",
  },
  {
    title: "Operation Sindoor: Storytelling Through Maps",
    poster: "/longVideos/operation-sindoor.jpg",
    url: "https://youtu.be/FYPZ2KGh1t4",
  },
];

// ==================== YOUTUBE ID HELPER ====================

function getYouTubeId(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.split("/")[1];
    }

    if (parsed.pathname.startsWith("/shorts/")) {
      return parsed.pathname.split("/")[2];
    }

    if (parsed.pathname.startsWith("/embed/")) {
      return parsed.pathname.split("/")[2];
    }

    return parsed.searchParams.get("v");
  } catch {
    return null;
  }
}

// ==================== YOUTUBE PLAYER ====================

// Shared player for the full Works galleries and the homepage Selected Works.
export function YouTubePlayer({
  item,
}: {
  item: Pick<LongVideo, "title" | "url">;
}) {
  const videoId = getYouTubeId(item.url);

  return (
    <div className="flex w-full flex-col bg-[#111111]">

      {/* Video Header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 md:px-5 md:py-4">

        {/* Video Title */}
        <h3 className="min-w-0 text-sm font-semibold md:text-lg">
          {item.title}
        </h3>

        {/* Watch on YouTube Button */}
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FF0033] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#d90029] md:text-sm"
        >
          <Youtube size={18} />

          Watch on YouTube

          <ArrowUpRight size={14} />
        </a>

      </div>

      {/* YouTube Video */}
      <div className="relative aspect-video w-full bg-black">
        {videoId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-white/60">
            Invalid YouTube video URL
          </div>
        )}
      </div>

    </div>
  );
}

// ==================== MAIN LONG VIDEOS SECTION ====================

export default function LongVideos({
  title = "Long-form Videos",
  description = "Full-length visual storytelling and documentary edits.",
  videos = longVideos,
}: LongVideosProps) {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const activeVideo =
    activeIndex !== null
      ? videos[activeIndex]
      : null;

  const findPlayable = (index: number, direction: number) => {
    for (let i = index + direction; i >= 0 && i < videos.length; i += direction) {
      if (!videos[i].placeholder && videos[i].url) return i;
    }
    return null;
  };

  const navigate = (direction: number) => {
    setActiveIndex((current) =>
      current === null ? null : findPlayable(current, direction) ?? current
    );
  };

  return (
    <>
      {/* Long Video Gallery */}
      <GallerySlider
        title={title}
        description={description}
        items={videos}
        onSelect={(index) => {
          if (!videos[index].placeholder && videos[index].url) setActiveIndex(index);
        }}
      />

      {/* Long Video Modal */}
      {activeVideo && activeIndex !== null && (
        <MediaModal
          title={activeVideo.title}
          onClose={() => setActiveIndex(null)}
          onPrevious={() => navigate(-1)}
          onNext={() => navigate(1)}
          hasPrevious={findPlayable(activeIndex, -1) !== null}
          hasNext={findPlayable(activeIndex, 1) !== null}
        >
          <YouTubePlayer
            key={activeIndex}
            item={activeVideo}
          />
        </MediaModal>
      )}
    </>
  );
}
