
"use client";

import {
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// ==================== TYPES ====================

type MediaModalProps = {
  title: string;
  vertical?: boolean;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
  children: ReactNode;
};

// Shared glass button style
export const glassButton =
  "flex shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-lg backdrop-blur-md transition hover:bg-white/25 active:scale-95 disabled:cursor-not-allowed disabled:opacity-25";

// ==================== COMPONENT ====================

export default function MediaModal({
  title,
  vertical = false,
  onClose,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
  children,
}: MediaModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Prevent background scrolling and pause the looping Shorts behind the modal.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    const previews = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[data-short-preview]")
    ).map((video) => ({
      video,
      autoplay: video.autoplay,
      wasPlaying: !video.paused,
    }));

    for (const { video } of previews) {
      // Disable autoplay as well as pausing, even if a preview is still loading.
      video.autoplay = false;
      video.pause();
    }

    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();

      for (const { video, autoplay, wasPlaying } of previews) {
        if (!video.isConnected) continue;
        video.autoplay = autoplay;
        const visible = video.dataset.shortPreviewVisible;
        if (visible === "true" || (visible === undefined && (autoplay || wasPlaying))) {
          video.muted = true;
          // Resume the existing loop at its paused position.
          void video.play().catch(() => {});
        }
      }
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (document.fullscreenElement) return;

      if (event.key === "Escape") {
        onClose();
        return;
      }

      // Keep keyboard focus inside the modal
      if (event.key === "Tab") {
        const elements =
          modalRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input, iframe, [tabindex="0"]'
          );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }

      // Don't interrupt the video progress slider
      if (event.target instanceof HTMLInputElement) return;

      if (event.key === "ArrowLeft" && hasPrevious) {
        event.preventDefault();
        onPrevious();
      }

      if (event.key === "ArrowRight" && hasNext) {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [
    onClose,
    onPrevious,
    onNext,
    hasPrevious,
    hasNext,
  ]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={modalRef}
      data-work-media-modal=""
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[99999] flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-black/80 px-10 py-16 text-white backdrop-blur-lg md:px-24"
    >

      {/* Opening Animation */}
      <style>{`
        @keyframes mediaModalIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>

      {/* Close Button — Always visible */}
      <button
        ref={closeRef}
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label="Close preview"
        className={`${glassButton} absolute right-4 top-3 z-50 h-11 w-11 md:right-6 md:top-4 md:h-12 md:w-12`}
      >
        <X size={24} />
      </button>

      {/* Previous Button */}
      <button
        type="button"
        disabled={!hasPrevious}
        onClick={(event) => {
          event.stopPropagation();
          onPrevious();
        }}
        aria-label="Previous item"
        className={`${glassButton} absolute left-1 top-1/2 z-40 h-9 w-9 -translate-y-1/2 md:left-6 md:h-12 md:w-12`}
      >
        <ChevronLeft size={22} />
      </button>

      {/* Next Button */}
      <button
        type="button"
        disabled={!hasNext}
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="Next item"
        className={`${glassButton} absolute right-1 top-1/2 z-40 h-9 w-9 -translate-y-1/2 md:right-6 md:h-12 md:w-12`}
      >
        <ChevronRight size={22} />
      </button>

      {/* Media Container */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl md:rounded-3xl"
        style={{
          maxWidth: vertical
            ? "min(480px, calc((100dvh - 128px) * 0.5625))"
            : "min(1300px, calc((100dvh - 240px) * 1.77778))",

          maxHeight: "calc(100dvh - 128px)",

          animation: "mediaModalIn 0.3s ease-out both",
        }}
      >
        {children}
      </div>

    </div>,
    document.body
  );
}
