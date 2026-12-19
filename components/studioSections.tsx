"use client";

import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, Quote, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { channels, channelPreview, testimonials, testimonialPreview, faqs } from "@/data/studioContent";

export function ChannelStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="channels" className="border-y border-[#A9C0BB]/15 bg-[#10343A]/40 py-10 text-center sm:py-14" aria-labelledby="channels-heading">
      <div className="studio-container">
        <h2 id="channels-heading" className="text-xl font-medium tracking-tight text-[#F4EFE6] sm:text-2xl">Channels we&apos;ve worked with</h2>
        {channelPreview && <p className="mt-2 text-xs text-[#A9C0BB]">Preview — replace with your actual channel names and logos.</p>}
        <div className="channel-window relative mx-auto mt-8 overflow-hidden">
          <div className="channel-track" data-paused={paused}>
            {[0, 1].map(copy => <div className="channel-group" key={copy} aria-hidden={copy === 1}>
              {channels.map((channel, index) => <div key={channel.name} className="channel-chip">
                <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-[#FFD3AE]/20 bg-[#071E23] text-sm font-semibold text-[#FFD3AE]">
                  {channel.image ? <Image src={channel.image} alt="" fill sizes="48px" className="object-cover" /> : String(index + 1).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap font-medium text-[#F4EFE6]">{channel.name}</span>
              </div>)}
            </div>)}
          </div>
        </div>
        <button type="button" onClick={() => setPaused(p => !p)} className="mt-4 motion-reduce:hidden text-xs text-[#A9C0BB] underline-offset-4 hover:text-[#FFD3AE] hover:underline" aria-pressed={paused}>{paused ? "Resume scrolling" : "Pause scrolling"}</button>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const count = testimonials.length;
  if (count === 0) return null;
  const move = (direction: number) => setActive(i => (i + direction + count) % count);
  const offsets = count >= 5 ? [-2, -1, 0, 1, 2] : count === 1 ? [0] : count === 2 ? [0, 1] : count === 3 ? [-1, 0, 1] : [-1, 0, 1, 2];

  return (
    <section id="testimonials" className="studio-section overflow-hidden" aria-labelledby="reviews-heading">
      <div className="studio-container">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="studio-kicker"><span className="studio-dot" /> Client testimonials</p>
            <h2 id="reviews-heading" className="studio-heading mt-4">What clients say<span>.</span></h2>
            {testimonialPreview && <p className="mt-3 text-sm text-[#A9C0BB]">Preview — editable testimonial cards.</p>}
          </div>
          <div className="flex items-center gap-3">
            <button className="studio-round" onClick={() => move(-1)} aria-label="Previous testimonial"><ArrowLeft size={21} /></button>
            <button className="studio-round" onClick={() => move(1)} aria-label="Next testimonial"><ArrowRight size={21} /></button>
          </div>
        </div>

        <div className="review-stage" role="region" aria-roledescription="carousel" aria-label="Client testimonials" tabIndex={0}
          onKeyDown={e => { if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); } else if (e.key === "ArrowRight") { e.preventDefault(); move(1); } }}
          onTouchStart={e => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={e => { if (touchStart.current === null) return; const delta = e.changedTouches[0].clientX - touchStart.current; if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1); touchStart.current = null; }}>
          {offsets.map(offset => {
            const index = (active + offset + count) % count;
            const review = testimonials[index];
            const center = offset === 0;
            return (
              <motion.article key={index} aria-hidden={!center} className={`review-card ${center ? "review-active" : "review-side"}`}
                initial={false} animate={{ x: offset * (center ? 0 : 265), y: Math.abs(offset) * 12, scale: center ? 1 : Math.abs(offset) === 1 ? 0.76 : 0.57, rotateY: offset === 0 ? 0 : offset > 0 ? -38 : 38, opacity: center ? 1 : Math.abs(offset) === 1 ? 0.65 : 0.24 }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 24 }}
                style={{ zIndex: 5 - Math.abs(offset) }}>
                <Quote size={34} className="text-[#FFD3AE]" strokeWidth={1.3} />
                <blockquote className="mt-5 text-lg leading-relaxed text-[#F4EFE6] sm:text-xl">{!testimonialPreview ? "“" : ""}{review.quote}{!testimonialPreview ? "”" : ""}</blockquote>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#A9C0BB]/20 pt-5">
                  <div><p className="font-semibold text-[#F4EFE6]">{review.name}</p><p className="mt-1 text-sm text-[#A9C0BB]">{review.role}</p></div>
                  {review.rating !== null && <span className="flex items-center gap-1 text-sm font-medium text-[#FFD3AE]"><Star size={16} fill="currentColor" /> {review.rating.toFixed(1)}</span>}
                </div>
              </motion.article>
            );
          })}
        </div>
        <div className="flex justify-center gap-2" aria-label="Select testimonial">
          {testimonials.map((review, index) => <button key={review.name} className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-[#FFD3AE]" : "w-2.5 bg-[#A9C0BB]/35 hover:bg-[#A9C0BB]"}`} onClick={() => setActive(index)} aria-label={`Show testimonial ${index + 1}`} aria-current={index === active ? "true" : undefined} />)}
        </div>
        <p className="sr-only" aria-live="polite">Testimonial {active + 1} of {count}: {testimonials[active].name}.</p>
      </div>
    </section>
  );
}

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="studio-section border-y border-[#A9C0BB]/15" aria-labelledby="faq-heading">
      <div className="studio-container grid gap-10 lg:grid-cols-[.7fr_1fr] lg:gap-20">
        <div>
          <p className="studio-kicker"><span className="studio-dot" /> FAQ</p>
          <h2 id="faq-heading" className="studio-heading mt-4">Good to know<span>.</span></h2>
          <p className="mt-5 max-w-sm leading-relaxed text-[#A9C0BB]">Answers to common questions about our tools, workflow and working together.</p>
          <Link href="/#contact" className="studio-button studio-button-secondary mt-7 inline-flex">Ask us a question <ArrowRight size={17} /></Link>
        </div>
        <div className="divide-y divide-[#A9C0BB]/15 border-y border-[#A9C0BB]/15">
          {faqs.map((faq, index) => {
            const expanded = open === index;
            return (
              <div key={faq.question}>
                <h3>
                  <button type="button" aria-expanded={expanded} aria-controls={`faq-answer-${index}`} id={`faq-question-${index}`} onClick={() => setOpen(expanded ? null : index)} className="group flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-base font-medium text-[#F4EFE6] transition hover:text-[#FFD3AE] sm:text-lg">
                    {faq.question}
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${expanded ? "border-[#FFD3AE] bg-[#FFD3AE] text-[#071E23]" : "border-[#A9C0BB]/20 text-[#FFD3AE]"}`}>{expanded ? <Minus size={18} /> : <Plus size={18} />}</span>
                  </button>
                </h3>
                <div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={!expanded} className="grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none" style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden"><p className="pb-6 pr-8 leading-relaxed text-[#A9C0BB]">{faq.answer}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
