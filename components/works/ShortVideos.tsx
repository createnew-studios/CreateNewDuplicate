
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  RotateCw,
  Maximize,
  Minimize,
} from "lucide-react";

import GallerySlider from "./GallerySlider";
import MediaModal, { glassButton } from "./MediaModal";

// ==================== VIDEO DATA ====================

type ShortVideo = {
  title: string;
  video?: string;
  preview?: string;
  poster?: string;
};

// Each gallery preview stays separate from the full player source.
// The full player loads the original 1080p video, including its audio.
const shortVideos: ShortVideo[] = [
  {
    title: "Do France and the Netherlands Share a Border?",
    preview: "/shortVideos/previews/france-netherlands-border.mp4",
    video: "/shortVideos/full/Border%20France%20NL.mp4",
  },
  {
    title: "Which Country Is Closest to Space?",
    preview: "/shortVideos/previews/country-closest-to-space.mp4",
    video: "/shortVideos/full/Country%20Closest%20to%20Space.mp4",
  },
  {
    title: "Why There's No Road Through the Darién Gap",
    preview: "/shortVideos/previews/darien-gap.mp4",
    video: "/shortVideos/full/Darein%20Gap.mp4",
  },
  {
    title: "The Different Americas Explained",
    preview: "/shortVideos/previews/america.mp4",
    video: "/shortVideos/full/difference%20between%20America.mp4",
  },
  {
    title: "Netherlands vs. Holland",
    preview: "/shortVideos/previews/netherlands-holland.mp4",
    video: "/shortVideos/full/Netheralnd%20and%20holland.mp4",
  },
  {
    title: "The Geography of Rio de Janeiro",
    preview: "/shortVideos/previews/rio-de-janeiro.mp4",
    video: "/shortVideos/full/Re%20di%20jinareiro%20main.mp4",
  },
  {
    title: "60 Seconds of Surprising Geography Facts",
    preview: "/shortVideos/previews/surprising-geography-facts.mp4",
    video: "/shortVideos/full/Surprising%20Geography%20Facts%201.mp4",
  },
  {
    title: "The Tiny Rock With a Huge Ocean Claim",
    preview: "/shortVideos/previews/tiny-rock.mp4",
    video: "/shortVideos/full/tiny%20rock%20Hasnain.mp4",
  },
  {
    title: "Which Countries Gave Us Famous Brands?",
    preview: "/shortVideos/previews/what-country-gave.mp4",
    video: "/shortVideos/full/Top%20Quest%20What%20country%20gave.mp4",
  },
  {
    title: "Why Are There Two Congos?",
    preview: "/shortVideos/previews/two-congos.mp4",
    video: "/shortVideos/full/Two%20Congo.mp4",
  },
  {
    title: "Could the United Kingdom Break Up?",
    preview: "/shortVideos/previews/uk-break-up.mp4",
    video: "/shortVideos/full/UK%20break%20up.mp4",
  },
  {
    title: "Spain's Strangest Borders",
    preview: "/shortVideos/previews/spain-border.mp4",
    video: "/shortVideos/full/Spain%20Border.mp4",
  },
];

// ==================== TIME FORMAT ====================

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}

// ==================== SHORT VIDEO PLAYER ====================

function ShortVideoPlayer({
  item,
}: {
  item: ShortVideo;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState(false);

  // Detect fullscreen changes
  useEffect(() => {
    const updateFullscreen = () => {
      setFullscreen(
        document.fullscreenElement === playerRef.current
      );
    };

    document.addEventListener(
      "fullscreenchange",
      updateFullscreen
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        updateFullscreen
      );
    };
  }, []);

  // Play or pause
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  // Skip forward or backward
  const skip = (seconds: number) => {
    const video = videoRef.current;

    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = Math.max(
      0,
      Math.min(
        video.duration,
        video.currentTime + seconds
      )
    );
  };

  // Mute or unmute
  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  // Seek video
  const seekVideo = (time: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = time;
    setCurrentTime(time);
  };

  // Enter or exit actual browser fullscreen
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (playerRef.current?.requestFullscreen) {
        await playerRef.current.requestFullscreen();
      } else {
        const video = videoRef.current as
          | (HTMLVideoElement & {
              webkitEnterFullscreen?: () => void;
            })
          | null;

        video?.webkitEnterFullscreen?.();
      }
    } catch {
      // Keep the modal open if fullscreen is unsupported
    }
  };

  const progress =
    duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={playerRef}
      className="group/player relative aspect-[9/16] w-full overflow-hidden bg-black fullscreen:h-full fullscreen:w-full"
    >

      {/* Video */}
      <video
        ref={videoRef}
        src={item.video}
        poster={item.poster}
        autoPlay
        playsInline
        preload="auto"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setError(true)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) =>
          setDuration(
            Number.isFinite(event.currentTarget.duration)
              ? event.currentTarget.duration
              : 0
          )
        }
        onDurationChange={(event) =>
          setDuration(
            Number.isFinite(event.currentTarget.duration)
              ? event.currentTarget.duration
              : 0
          )
        }
        onVolumeChange={(event) =>
          setMuted(event.currentTarget.muted)
        }
        className="absolute inset-0 h-full w-full cursor-pointer object-contain"
      />

      {/* Video Title */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent px-5 pb-14 pt-5">
        <h3 className="text-base font-semibold md:text-xl">
          {item.title}
        </h3>
      </div>

      {/* Center Playback Controls */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center gap-4 transition-opacity duration-300 ${
          playing
            ? "opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100"
            : "opacity-100"
        }`}
      >

        {/* Rewind 10 Seconds */}
        <button
          type="button"
          onClick={() => skip(-10)}
          aria-label="Rewind 10 seconds"
          className={`${glassButton} pointer-events-auto relative h-11 w-11 md:h-14 md:w-14`}
        >
          <RotateCcw size={24} />

          <span className="absolute mt-1 text-[9px] font-bold">
            10
          </span>
        </button>

        {/* Play / Pause */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className={`${glassButton} pointer-events-auto h-16 w-16 md:h-20 md:w-20`}
        >
          {playing ? (
            <Pause size={28} fill="currentColor" />
          ) : (
            <Play
              size={28}
              fill="currentColor"
              className="ml-1"
            />
          )}
        </button>

        {/* Forward 10 Seconds */}
        <button
          type="button"
          onClick={() => skip(10)}
          aria-label="Forward 10 seconds"
          className={`${glassButton} pointer-events-auto relative h-11 w-11 md:h-14 md:w-14`}
        >
          <RotateCw size={24} />

          <span className="absolute mt-1 text-[9px] font-bold">
            10
          </span>
        </button>

      </div>

      {/* Bottom Controls */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-4 pt-14 md:px-4 md:pb-5">
        <div className="flex items-center gap-2 md:gap-3">

          {/* Volume Button */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute" : "Mute"}
            className={`${glassButton} h-9 w-9 md:h-11 md:w-11`}
          >
            {muted ? (
              <VolumeX size={18} />
            ) : (
              <Volume2 size={18} />
            )}
          </button>

          {/* Current Time */}
          <span className="shrink-0 text-[10px] font-semibold tabular-nums md:text-xs">
            {formatTime(currentTime)}
          </span>

          {/* Progress Bar */}
          <input
            type="range"
            min={0}
            max={duration}
            step={0.01}
            value={currentTime}
            disabled={duration === 0}
            onChange={(event) =>
              seekVideo(Number(event.target.value))
            }
            aria-label="Video progress"
            style={{
              background: `linear-gradient(to right, white ${progress}%, rgba(255,255,255,0.35) ${progress}%)`,
            }}
            className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full accent-white [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />

          {/* Total Duration */}
          <span className="shrink-0 text-[10px] font-semibold tabular-nums md:text-xs">
            {formatTime(duration)}
          </span>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              fullscreen
                ? "Exit fullscreen"
                : "Enter fullscreen"
            }
            className={`${glassButton} h-9 w-9 md:h-11 md:w-11`}
          >
            {fullscreen ? (
              <Minimize size={18} />
            ) : (
              <Maximize size={18} />
            )}
          </button>

        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 p-5 text-center">
          <p className="font-semibold">
            Video unavailable
          </p>

          <p className="mt-2 break-all text-sm text-white/50">
            Check file path: {item.video}
          </p>
        </div>
      )}

    </div>
  );
}

// ==================== MAIN SHORT VIDEOS SECTION ====================

export default function ShortVideos() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const activeVideo =
    activeIndex !== null
      ? shortVideos[activeIndex]
      : null;

  const navigate = (direction: number) => {
    setActiveIndex((current) => {
      if (current === null) return null;

      // Empty slots are reserved for future uploads, not playable items.
      for (
        let next = current + direction;
        next >= 0 && next < shortVideos.length;
        next += direction
      ) {
        if (shortVideos[next].video) return next;
      }
      return current;
    });
  };

  return (
    <>
      {/* Short Video Gallery */}
      <GallerySlider
        title="Short-form Videos"
        description="Vertical map storytelling and geography shorts."
        items={shortVideos}
        vertical
        onSelect={setActiveIndex}
      />

      {/* Short Video Modal */}
      {activeVideo?.video && activeIndex !== null && (
        <MediaModal
          title={activeVideo.title}
          vertical
          onClose={() => setActiveIndex(null)}
          onPrevious={() => navigate(-1)}
          onNext={() => navigate(1)}
          hasPrevious={shortVideos.slice(0, activeIndex).some((item) => item.video)}
          hasNext={shortVideos.slice(activeIndex + 1).some((item) => item.video)}
        >
          <ShortVideoPlayer
            key={activeIndex}
            item={activeVideo}
          />
        </MediaModal>
      )}
    </>
  );
}
