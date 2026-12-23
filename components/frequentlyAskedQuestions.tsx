"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

// ==================== FAQ DATA ====================
// Add, remove or edit question/answer pairs in the appropriate category.
type Question = { question: string; answer: string };
type Category = "creators" | "realEstate";

const categories: { id: Category; label: string }[] = [
  { id: "creators", label: "For Content Creators" },
  { id: "realEstate", label: "For Real Estate" },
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

  // Real estate FAQs — inspired by common questions from property marketing clients.
  realEstate: [
    {
      question: "Can you incorporate my existing drone footage?",
      answer: "Share your aerial footage and the details you want to highlight. We can review the clips and plan how to integrate map animations, labels and property overlays.",
    },
    {
      question: "Can you create a property animation without drone footage?",
      answer: "Yes. A map-based location animation can present the property, surrounding area and nearby points of interest even without aerial footage.",
    },
    {
      question: "What information do you need to get started?",
      answer: "Send the property address or map pin, any available footage or photos, key locations to highlight, branding assets, preferred video format and your deadline.",
    },
    {
      question: "Can you match my brokerage branding and listing requirements?",
      answer: "Yes. Share your logo, colors, fonts and any MLS or listing guidelines. We can tailor the visuals to the supplied specifications for your review before publishing.",
    },
    {
      question: "How do you determine property boundaries?",
      answer: "We work from the property maps, parcel outlines or boundary references you provide. Animation overlays are illustrative and should not be treated as a legal property survey.",
    },
    {
      question: "Can you combine animated maps with drone overlays?",
      answer: "Share your footage and creative direction so we can plan transitions between maps and aerial views, with location markers, labels and boundary highlights where suitable.",
    },
    {
      question: "Can you highlight nearby amenities and transport links?",
      answer: "Yes. We can showcase relevant roads, transit connections, schools, commercial areas and other nearby landmarks based on the details you provide.",
    },
    {
      question: "How long will my real estate animation take?",
      answer: "Timing depends on the animation length, complexity, available footage and revision needs. We will discuss a realistic delivery schedule once we have your brief.",
    },
    {
      question: "Can I request revisions after receiving the animation?",
      answer: "We can discuss revisions and the scope of any additional changes before starting, so the process is clear for both sides.",
    },
    {
      question: "What formats are available for final delivery?",
      answer: "Tell us where you intend to publish the video, such as a listing platform, website or social media. We can agree on the appropriate resolution, aspect ratio and delivery format.",
    },
    {
      question: "How much does a real estate animation cost?",
      answer: "Each project is quoted based on its scope, animation style, duration and the materials provided. Send us your brief for a custom quote.",
    },
    {
      question: "How do payments work?",
      answer: "Payment terms and available payment methods are confirmed when we agree on the project quote.",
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
        {/* Heading */}
        <div data-reveal="up" data-reveal-on-load>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#FFD3AE]">FAQs</p>
          <h2 id="faq-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">
            Frequently asked questions<span className="text-[#FFD3AE]">.</span>
          </h2>
          <p className="mt-6 text-[#A9C0BB]">
            Clear answers on our services and how we collaborate.
          </p>
        </div>

        {/* FAQ column: category selection is directly above the questions. */}
        <div className="min-w-0">
          {/* Category selector sits above the accordion and uses the site’s entrance animation. */}
          <div
            data-reveal="up"
            data-reveal-on-load
            data-reveal-delay="1"
            role="group"
            aria-label="FAQ category"
            className="mb-6 grid w-full grid-cols-2 gap-1 sm:inline-flex sm:w-auto sm:flex-wrap rounded-2xl border border-[#A9C0BB]/20 bg-white/[0.03] p-1"
          >
            {categories.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                aria-controls="faq-questions"
                onClick={() => selectCategory(id)}
                className={`rounded-xl px-3 py-3 text-center text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD3AE] sm:px-5 ${
                  category === id
                    ? "bg-[#FFD3AE] text-[#071E23]"
                    : "text-[#A9C0BB] hover:bg-white/5 hover:text-[#F4EFE6]"
                }`}
              >
                {label}
              </button>
            ))}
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
                <div key={question} data-reveal="up" data-reveal-on-load data-reveal-delay={i % 3}>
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
      </div>
    </section>
  );
}
