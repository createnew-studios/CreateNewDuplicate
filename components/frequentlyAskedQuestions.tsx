"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

// ==================== FAQ DATA ====================
// Add, remove or edit question/answer pairs in the appropriate category.
type Question = { question: string; answer: string };
type Category = "creators" | "realEstate";

const categories: { id: Category; label: string }[] = [
  { id: "creators", label: "Content Creators" },
  { id: "realEstate", label: "Real Estate" },
];

const questions: Record<Category, Question[]> = {
  // Existing documentary and motion graphics FAQs.
  creators: [
    {
      question: "What software do you use?",
      answer: "We use Adobe After Effects, Premiere Pro and Photoshop, plus specialized mapping tools where needed.",
    },
    {
      question: "Do you work with GEOlayers 3?",
      answer: "Yes. We use GEOlayers 3 with After Effects to create animated maps, routes, labels and borders.",
    },
    {
      question: "Can you create custom map styles?",
      answer: "Yes. Share visual references or your brand palette and we'll explore a custom map style for your project.",
    },
    {
      question: "Do you provide documentary-style video editing?",
      answer: "Yes. Our studio works on documentary editing, cinematic map sequences, motion graphics and explainers.",
    },
    {
      question: "Can you work with an existing script?",
      answer: "Yes. We can design animations and edit sequences to match your script, voiceover and creative direction.",
    },
    {
      question: "What is your typical turnaround time?",
      answer: "Timelines depend on the project scope and revision needs. Tell us your brief and deadline to discuss a schedule.",
    },
    {
      question: "Do you offer ongoing monthly collaborations?",
      answer: "Yes. We welcome both individual projects and ongoing collaborations with channels and creative teams.",
    },
    {
      question: "Can you provide project files?",
      answer: "Let us know what editable deliverables you require so we can discuss source-file availability before starting.",
    },

    // Geography and YouTube thumbnail FAQs.
    {
      question: "Do you design YouTube thumbnails?",
      answer: "Yes. We create custom thumbnails for geography, history, documentary and educational content.",
    },
    {
      question: "Can you match my channel's thumbnail style?",
      answer: "Yes. Share your existing thumbnails, brand colors or design references so we can create a thumbnail that fits your channel's visual identity.",
    },
    {
      question: "What do you need to design a thumbnail?",
      answer: "Share your video topic or title, key visual ideas, any required text, design references and your deadline. We can discuss alternative concepts if needed.",
    },
  ],

  // Real estate FAQs — keep project-specific costs and delivery times flexible.
  realEstate: [
    {
      question: "What types of real estate animations do you create?",
      answer: "We create animated property location maps that showcase the surrounding area, nearby landmarks, connectivity and geographic context.",
    },
    {
      question: "Can you highlight nearby roads, landmarks and amenities?",
      answer: "Yes. We can highlight relevant roads, transport links, schools, commercial areas and other points of interest using the locations and details you provide.",
    },
    {
      question: "What information do you need to start?",
      answer: "Share the property address or map pin, the locations you want to highlight, any available property visuals, brand references and your desired video length.",
    },
    {
      question: "Can you match our real estate brand?",
      answer: "Yes. Share your logo, brand colors, fonts and visual references so we can discuss a map style and animation that fit your branding.",
    },
    {
      question: "Can the animation be used for social media and property listings?",
      answer: "Tell us where you plan to use the video and the required aspect ratio. We can discuss formats that fit your property listings, website or social media campaign.",
    },
    {
      question: "How long does a real estate animation take?",
      answer: "The schedule depends on the video's length, complexity, available materials and revision requirements. Share your deadline so we can agree on a realistic timeline.",
    },
    {
      question: "How much does a real estate animation cost?",
      answer: "Pricing depends on the animation style, video length and project requirements. Share your brief and we can discuss a custom quote.",
    },
  ],
};

// ==================== FAQ COMPONENT ====================
export default function FrequentlyAskedQuestions() {
  const [category, setCategory] = useState<Category>("creators");
  const [open, setOpen] = useState<number | null>(0);

  // Switching categories closes the previous answer so it cannot carry over.
  const selectCategory = (next: Category) => {
    if (next === category) return;
    setCategory(next);
    setOpen(null);
  };

  return (
    <section
      id="faq"
      className="bg-[#071E23] px-6 py-24 text-[#F4EFE6]"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr]">
        {/* Heading and category selector */}
        <div data-reveal="up">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#FFD3AE]">FAQs</p>
          <h2 id="faq-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">
            Frequently asked questions<span className="text-[#FFD3AE]">.</span>
          </h2>
          <p className="mt-6 text-[#A9C0BB]">
            Clear answers on our services and how we collaborate.
          </p>

          {/* Two responsive options in the existing studio palette. */}
          <div
            role="group"
            aria-label="FAQ category"
            className="mt-8 inline-flex max-w-full flex-wrap gap-1 rounded-2xl border border-[#A9C0BB]/20 bg-white/[0.03] p-1"
          >
            {categories.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                aria-controls="faq-questions"
                onClick={() => selectCategory(id)}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD3AE] sm:px-5 ${
                  category === id
                    ? "bg-[#FFD3AE] text-[#071E23]"
                    : "text-[#A9C0BB] hover:bg-white/5 hover:text-[#F4EFE6]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Only the selected category's questions are rendered. */}
        <div
          id="faq-questions"
          key={category}
          className="divide-y divide-[#A9C0BB]/20 border-t border-[#A9C0BB]/20"
        >
          {questions[category].map(({ question, answer }, i) => {
            const answerId = `faq-answer-${category}-${i}`;
            const expanded = open === i;

            return (
              <div key={question} data-reveal="up" data-reveal-delay={i % 3}>
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-medium hover:text-[#FFD3AE]"
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setOpen(expanded ? null : i)}
                  >
                    {question}
                    <Plus
                      aria-hidden="true"
                      className={`shrink-0 text-[#FFD3AE] transition-transform ${expanded ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div id={answerId} hidden={!expanded} className="pb-6 leading-relaxed text-[#A9C0BB]">
                  {answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
