"use client";

import { useEffect, useRef } from "react";

const VIDEO_ID = "ntMlJpSEmbU";
const VISIBILITY_THRESHOLD = 0.6;
const POSITION_KEY = `create-new:showreel-position:${VIDEO_ID}`;
const AUDIO_KEY = `create-new:showreel-audio:${VIDEO_ID}`;

type Player = {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  setVolume(volume: number): void;
  getVolume(): number;
  getCurrentTime(): number;
  destroy(): void;
};

type PlayerEvent = { target: Player };
type YouTubeAPI = {
  Player: new (
    element: HTMLIFrameElement,
    options: {
      events: {
        onReady: (event: PlayerEvent) => void;
        onStateChange: (event: PlayerEvent & { data: number }) => void;
        onAutoplayBlocked: (event: PlayerEvent) => void;
      };
    }
  ) => Player;
};

type YouTubeWindow = Window & {
  YT?: YouTubeAPI;
  onYouTubeIframeAPIReady?: () => void;
};

let apiPromise: Promise<YouTubeAPI> | null = null;

function loadPlayerAPI(): Promise<YouTubeAPI> {
  const ytWindow = window as YouTubeWindow;
  if (ytWindow.YT?.Player) return Promise.resolve(ytWindow.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise<YouTubeAPI>((resolve, reject) => {
    const previousCallback = ytWindow.onYouTubeIframeAPIReady;
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    const script = existing ?? document.createElement("script");

    const cleanup = () => {
      window.clearTimeout(timeout);
      script.removeEventListener("error", onError);
      if (ytWindow.onYouTubeIframeAPIReady === onReady) {
        ytWindow.onYouTubeIframeAPIReady = previousCallback;
      }
    };
    const onError = () => {
      cleanup();
      if (!existing) script.remove();
      reject(new Error("YouTube player API unavailable"));
    };
    const onReady = () => {
      const api = ytWindow.YT;
      if (api?.Player) {
        cleanup();
        resolve(api);
      }
      previousCallback?.();
    };
    const timeout = window.setTimeout(onError, 15000);

    ytWindow.onYouTubeIframeAPIReady = onReady;
    script.addEventListener("error", onError, { once: true });
    if (!existing) {
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }
  }).catch((error: unknown) => {
    apiPromise = null;
    throw error;
  });

  return apiPromise;
}

export default function HeroShowreel() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Prefer sound at 100% on the first visit, but fall back to muted autoplay
    // if the browser blocks sound. Preserve native mute/volume choices across navigation.
    let soundWanted = true;
    let preferredVolume = 100;
    try {
      const saved = JSON.parse(sessionStorage.getItem(AUDIO_KEY) ?? "null");
      if (saved && typeof saved.soundWanted === "boolean" &&
          Number.isInteger(saved.volume) && saved.volume >= 0 && saved.volume <= 100) {
        soundWanted = saved.soundWanted;
        preferredVolume = saved.volume;
      }
    } catch {
      // Storage is optional.
    }

    // The API owns this iframe, not React. A single player is kept alive
    // as the hero moves in and out of view, preserving the playback position.
    const frame = document.createElement("iframe");
    const params = new URLSearchParams({
      autoplay: "0",
      mute: soundWanted ? "0" : "1",
      loop: "1",
      playlist: VIDEO_ID,
      controls: "1",
      playsinline: "1",
      enablejsapi: "1",
      origin: window.location.origin,
      rel: "0",
      cc_load_policy: "0",
    });
    // A fresh visit from the Works route can restore this tab\'s last position.
    // Ordinary scrolling preserves the same player and needs no seeking.
    try {
      const saved = Number(sessionStorage.getItem(POSITION_KEY));
      if (Number.isFinite(saved) && saved >= 1) params.set("start", String(Math.floor(saved)));
    } catch {
      // Storage may be disabled; in-page pause/resume still works.
    }
    frame.src = `https://www.youtube.com/embed/${VIDEO_ID}?${params}`;
    frame.title = "Documentary Map Animation Showcase";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.className = "block h-full w-full border-0";
    host.appendChild(frame);

    let disposed = false;
    let player: Player | null = null;
    let ready = false;
    let inViewport = false;
    let pageLeaving = false;
    let active = false;
    let hasPlayed = false;
    let waitingForGesture = false;
    let triedMutedFallback = false;

    const isVisible = () => {
      const fullscreen = document.fullscreenElement;
      const videoFullscreen = fullscreen === frame || Boolean(fullscreen?.contains(frame));
      return !pageLeaving && document.visibilityState === "visible" &&
        (inViewport || videoFullscreen);
    };

    const pause = () => {
      if (!ready || !player) return;
      if (active) {
        // Read the native controls before silently pausing offscreen.
        // Never overwrite the viewer's mute/volume choice on resume.
        soundWanted = !player.isMuted();
        const volume = player.getVolume();
        if (Number.isFinite(volume) && volume >= 0 && volume <= 100) {
          preferredVolume = Math.round(volume);
        }
        try {
          sessionStorage.setItem(AUDIO_KEY, JSON.stringify({ soundWanted, volume: preferredVolume }));
        } catch {
          // Storage is optional.
        }
      }
      if (hasPlayed) {
        try {
          const seconds = player.getCurrentTime();
          if (Number.isFinite(seconds) && seconds >= 0) {
            sessionStorage.setItem(POSITION_KEY, String(seconds));
          }
        } catch {
          // Storage is optional.
        }
      }
      active = false;
      waitingForGesture = false;
      player.mute();
      player.pauseVideo();
    };

    const syncPlayback = () => {
      if (!ready || !player || disposed) return;
      const visible = isVisible();
      if (visible === active) return;
      if (!visible) {
        pause();
        return;
      }

      active = true;
      waitingForGesture = false;
      triedMutedFallback = !soundWanted;
      if (soundWanted) player.unMute();
      else player.mute();
      player.playVideo();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        inViewport = entry.isIntersecting && entry.intersectionRatio >= VISIBILITY_THRESHOLD;
        syncPlayback();
      },
      // Exclude the fixed navigation bar from visible player area.
      { threshold: [0, VISIBILITY_THRESHOLD], rootMargin: "-96px 0px 0px 0px" }
    );
    observer.observe(frame);

    const onGesture = (event: Event) => {
      if (!event.isTrusted || !ready || !player || !active || !isVisible()) return;
      if (waitingForGesture) {
        waitingForGesture = false;
        player.playVideo();
      }
    };

    const leavePage = () => {
      pageLeaving = true;
      pause();
    };
    const returnPage = () => {
      pageLeaving = false;
      syncPlayback();
    };
    const gestures = ["pointerdown", "keydown", "touchend"] as const;

    for (const gesture of gestures) {
      document.addEventListener(gesture, onGesture, { passive: true, capture: true });
    }
    document.addEventListener("visibilitychange", syncPlayback);
    document.addEventListener("fullscreenchange", syncPlayback);
    window.addEventListener("create-new:leave-showreel", leavePage);
    window.addEventListener("pagehide", leavePage);
    window.addEventListener("pageshow", returnPage);

    loadPlayerAPI()
      .then((api) => {
        if (disposed) return;
        player = new api.Player(frame, {
          events: {
            onReady: (event) => {
              if (disposed) return;
              player = event.target;
              ready = true;
              player.setVolume(preferredVolume);
              player.mute();
              // Never start until the observer reports actual visibility.
              if (isVisible()) syncPlayback();
              else player.pauseVideo();
            },
            onStateChange: (event) => {
              if (disposed || !ready) return;
              if (event.data === 1) hasPlayed = true;
              if (event.data === 1 || event.data === 3) {
                if (!isVisible()) pause();
                else if (event.data === 1) waitingForGesture = false;
              }
            },
            onAutoplayBlocked: () => {
              if (disposed || !player || !active || !isVisible()) return;
              // First-time visitors may not have granted audible autoplay.
              // Retry once muted instead of leaving the showreel on its poster.
              // The user can unmute normally with the existing YouTube controls.
              if (!triedMutedFallback) {
                triedMutedFallback = true;
                player.mute();
                player.playVideo();
                return;
              }

              // If the browser also disallows muted autoplay, retain native
              // Play and retry on the next genuine user gesture.
              waitingForGesture = true;
            },
          },
        });
      })
      .catch(() => {
        // If the external API is blocked, retain the native, non-autoplaying iframe.
      });

    return () => {
      disposed = true;
      observer.disconnect();
      for (const gesture of gestures) {
        document.removeEventListener(gesture, onGesture, true);
      }
      document.removeEventListener("visibilitychange", syncPlayback);
      document.removeEventListener("fullscreenchange", syncPlayback);
      window.removeEventListener("create-new:leave-showreel", leavePage);
      window.removeEventListener("pagehide", leavePage);
      window.removeEventListener("pageshow", returnPage);
      pause();
      player?.destroy();
      frame.remove();
    };
  }, []);

  return <div ref={hostRef} className="h-full w-full" />;
}
