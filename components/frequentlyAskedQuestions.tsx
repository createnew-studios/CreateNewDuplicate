"use client";
import {useState} from "react";
import {Plus} from "lucide-react";
// Editable questions based on the reference FAQ topics, with original studio answers.
const questions=[
["What software do you use?","We use Adobe After Effects, Premiere Pro and Photoshop, plus specialized mapping tools where needed."],
["Do you work with GEOlayers 3?","Yes. We use GEOlayers 3 with After Effects to create animated maps, routes, labels and borders."],
["Can you create custom map styles?","Yes. Share visual references or your brand palette and we'll explore a custom map style for your project."],
["Do you provide documentary-style video editing?","Yes. Our studio works on documentary editing, cinematic map sequences, motion graphics and explainers."],
["Can you work with an existing script?","Yes. We can design animations and edit sequences to match your script, voiceover and creative direction."],
["What is your typical turnaround time?","Timelines depend on the project scope and revision needs. Tell us your brief and deadline to discuss a schedule."],
["Do you offer ongoing monthly collaborations?","Yes. We welcome both individual projects and ongoing collaborations with channels and creative teams."],
["Can you provide project files?","Let us know what editable deliverables you require so we can discuss source-file availability before starting."]
];
export default function FrequentlyAskedQuestions(){const [open,setOpen]=useState<number|null>(0);return <section id="faq" className="bg-[#071E23] px-6 py-24 text-[#F4EFE6]" aria-labelledby="faq-heading"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr]"><div data-reveal="up"><p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#FFD3AE]">FAQs</p><h2 id="faq-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">Frequently asked questions<span className="text-[#FFD3AE]">.</span></h2><p className="mt-6 text-[#A9C0BB]">Clear answers on tools, map styles and how we collaborate.</p></div><div className="divide-y divide-[#A9C0BB]/20 border-t border-[#A9C0BB]/20">{questions.map(([question,answer],i)=><div key={question} data-reveal="up" data-reveal-delay={i % 3}><h3><button className="flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-medium hover:text-[#FFD3AE]" aria-expanded={open===i} aria-controls={`answer-${i}`} onClick={()=>setOpen(open===i?null:i)}>{question}<Plus className={`shrink-0 text-[#FFD3AE] transition-transform ${open===i?"rotate-45":""}`}/></button></h3><div id={`answer-${i}`} hidden={open!==i} className="pb-6 leading-relaxed text-[#A9C0BB]">{answer}</div></div>)}</div></div></section>}
