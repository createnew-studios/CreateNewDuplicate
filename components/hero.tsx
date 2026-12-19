"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const VIDEO_ID = "wYlIIqKtxz8";

export default function HeroSection({ id }: { id?: string }) {
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();
  const [animatePreview, setAnimatePreview] = useState(true);
  const previewRef = useRef<HTMLVideoElement>(null);
  const previewRunning = !reduceMotion && animatePreview;

  useEffect(() => {
    const video = previewRef.current;
    if (!video || playing) return;
    if (previewRunning) video.play().catch(() => {});
    else video.pause();
  }, [playing, previewRunning]);

  return (
    <section id={id} className="studio-hero relative isolate overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="studio-container relative pt-36 pb-14 sm:pt-44 sm:pb-20 lg:pt-48">
        <div className="grid items-end gap-9 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <motion.div className="hero-motion" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            <p className="studio-kicker mb-5"><span className="studio-dot" /> Independent creative studio</p>
            <h1 className="hero-title text-[#F4EFE6]">
              <span className="block overflow-hidden"><motion.span className="block hero-motion" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>Create</motion.span></span>
              <span className="block overflow-hidden"><motion.span className="block hero-motion text-[#FFD3AE]" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}>New<span className="text-[#F4EFE6]">.</span></motion.span></span>
            </h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="hero-motion max-w-lg pb-2">
            <p className="text-2xl leading-tight tracking-tight text-[#F4EFE6] sm:text-3xl">Every frame is something we&apos;ve built.</p>
            <p className="mt-4 text-base leading-relaxed text-[#A9C0BB] sm:text-lg">Map animation, documentary motion design and visual storytelling that bring complex ideas to life.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/#contact" className="studio-button studio-button-primary">Let&apos;s work together <ArrowUpRight size={18} /></Link>
              <a href="#work" className="studio-button studio-button-secondary">Explore our work <ArrowDown size={17} /></a>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }} className="hero-motion mt-12 overflow-hidden rounded-2xl border border-[#A9C0BB]/20 bg-[#10343A] shadow-2xl sm:mt-16 sm:rounded-3xl">
          <div className="relative aspect-video overflow-hidden bg-[#10343A]">
            {playing ? (
              <iframe title="Create New studio showreel" src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="h-full w-full border-0" />
            ) : (
              <button onClick={() => setPlaying(true)} type="button" aria-label="Play Create New showreel" className="group relative flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-5px] focus-visible:outline-[#FFD3AE]">
                <video ref={previewRef} src="/videoEditingService/project1.mp4" poster="/mapImages/1.jpg" muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#071E23]/85 via-[#071E23]/15 to-[#071E23]/20" />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#FFD3AE]/70 bg-[#071E23]/75 text-[#FFD3AE] backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-[#FFD3AE] group-hover:text-[#071E23] sm:h-24 sm:w-24"><Play size={30} fill="currentColor" strokeWidth={1} /></span>
                <span className="absolute bottom-5 left-5 text-left sm:bottom-8 sm:left-8"><span className="block text-xs font-medium uppercase tracking-[.2em] text-[#FFD3AE]">Create New</span><span className="mt-1 block text-xl font-semibold text-[#F4EFE6] sm:text-3xl">Studio showreel</span></span>
              </button>
            )}
            {!playing && <button type="button" onClick={() => setAnimatePreview(value => !value)} aria-label={animatePreview ? "Pause showreel preview" : "Play showreel preview"} className="absolute right-4 top-4 z-10 flex motion-reduce:hidden items-center gap-2 rounded-full border border-[#F4EFE6]/30 bg-[#071E23]/80 px-3 py-2 text-xs text-[#F4EFE6] backdrop-blur hover:text-[#FFD3AE]">
              {animatePreview ? <Pause size={15} /> : <Play size={15} />} {animatePreview ? "Pause preview" : "Play preview"}
            </button>}
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-[#A9C0BB]/15 px-5 py-3 text-xs text-[#A9C0BB] sm:px-7 sm:py-4 sm:text-sm">
            <span>Selected motion work</span>
            <a href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#FFD3AE] hover:text-[#F4EFE6]">Watch on YouTube <ArrowUpRight size={16} /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
