"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, X, ArrowLeft, ArrowRight } from "lucide-react";

type Work = {
  title: string;
  category: string;
  description: string;
  video?: string;
  image?: string;
  images?: string[];
  youtube?: string;
};

const works: Work[] = [
  { title: "Map Animation Workflow", category: "Map animation", description: "Custom maps, routes and camera movements crafted in After Effects and GEOlayers 3.", video: "/videoEditingService/project1.mp4", youtube: "https://youtu.be/_89YYh8vEWQ?si=_8kM1HSf_B7tSuxG" },
  { title: "Cinematic Documentary Animation", category: "Documentary", description: "Layered visual storytelling, cinematic pacing and dynamic motion.", video: "/videoEditingService/project2.mp4", youtube: "https://youtu.be/zZdhnt3rEK0?si=S6s8QYMxPYP2sNnN" },
  { title: "Real Estate Animation", category: "Real estate", description: "Drone footage enhanced with property outlines, labels and geographic context.", video: "/videoEditingService/project3.mp4", youtube: "https://www.youtube.com/watch?v=etUM_GKxEEU" },
  { title: "Custom Map Style", category: "Map design", description: "A collection of map styles created with Mapbox and MapTiler for visual storytelling.", image: "/mapImages/1.jpg", images: Array.from({ length: 18 }, (_, index) => `/mapImages/${index + 1}.jpg`) },
  { title: "Thumbnail Design", category: "Design", description: "Typography, compositing and visual contrast for YouTube thumbnails.", image: "/projectImage/all thumbnail photo.jpg" },
];

export default function VideoShowcase({ id, full = false }: { id?: string; full?: boolean }) {
  const [selected, setSelected] = useState<Work | null>(null);
  const [slide, setSlide] = useState(0);
  const [filter, setFilter] = useState("All");
  const dialog = useRef<HTMLDialogElement>(null);
  const categories = ["All", ...Array.from(new Set(works.map(work => work.category)))];
  const shown = full ? works.filter(work => filter === "All" || work.category === filter) : works.slice(0, 3);
  const open = (work: Work) => {
    setSelected(work);
    setSlide(0);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const changeSlide = (direction: number) => {
    const count = selected?.images?.length ?? 1;
    setSlide(index => (index + direction + count) % count);
  };

  return (
    <section id={id} className={`studio-section ${full ? "pt-36 sm:pt-44" : ""}`} aria-labelledby="work-heading">
      <div className="studio-container">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
          <div>
            <p className="studio-kicker"><span className="studio-dot" /> Portfolio</p>
            <h2 id="work-heading" className="studio-heading mt-4">{full ? "Our work" : "Selected work"}<span>.</span></h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A9C0BB] sm:text-lg">A selection of our map animations, documentary projects and visual design.</p>
          </div>
          {!full && <Link href="/works" className="studio-button studio-button-secondary">View all work <ArrowUpRight size={18} /></Link>}
        </div>
        {full && <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects">
          {categories.map(category => <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)} className={`rounded-full border px-4 py-2 text-sm transition ${filter === category ? "border-[#FFD3AE] bg-[#FFD3AE] text-[#071E23]" : "border-[#A9C0BB]/25 text-[#A9C0BB] hover:border-[#FFD3AE] hover:text-[#FFD3AE]"}`}>{category}</button>)}
        </div>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(work => <button type="button" key={work.title} onClick={() => open(work)} className="group flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#A9C0BB]/15 bg-[#10343A]/55 text-left transition hover:-translate-y-1 hover:border-[#FFD3AE]/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD3AE] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <div className="relative aspect-video w-full overflow-hidden bg-[#10343A]">
              {work.video ? <video src={`${work.video}#t=0.2`} muted playsInline preload="metadata" aria-hidden="true" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" /> : work.image ? <Image src={work.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" /> : null}
              <span className="absolute inset-0 bg-gradient-to-t from-[#071E23]/40 via-transparent to-transparent" />
              <span className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full border border-[#F4EFE6]/40 bg-[#071E23]/70 text-[#FFD3AE] backdrop-blur transition group-hover:bg-[#FFD3AE] group-hover:text-[#071E23]">{work.video ? <Play size={20} fill="currentColor" /> : <ArrowUpRight size={22} />}</span>
            </div>
            <div className="flex flex-1 flex-col px-5 pb-6 pt-5 sm:px-6">
              <span className="text-xs font-medium uppercase tracking-[.15em] text-[#FFD3AE]">{work.category}</span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F4EFE6]">{work.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A9C0BB]">{work.description}</p>
            </div>
          </button>)}
        </div>
      </div>
      <dialog ref={dialog} onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) close(); }} className="studio-dialog" aria-labelledby="project-title">
        {selected && <div className="w-full">
          <div className="flex items-center justify-between gap-4 p-4 sm:p-6">
            <h3 id="project-title" className="text-lg font-semibold text-[#F4EFE6] sm:text-2xl">{selected.title}</h3>
            <button aria-label="Close project" onClick={close} className="studio-round shrink-0"><X size={20} /></button>
          </div>
          {selected.video ? <video key={selected.video} src={selected.video} autoPlay controls playsInline className="max-h-[65dvh] w-full bg-black" /> : selected.image ? <div className="relative flex min-h-48 items-center justify-center bg-[#071E23]">
            <Image src={selected.images?.[slide] ?? selected.image} alt={`${selected.title} preview ${slide + 1}`} width={1400} height={800} className="max-h-[65dvh] w-full object-contain" />
            {selected.images && selected.images.length > 1 && <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2"><button onClick={() => changeSlide(-1)} aria-label="Previous image" className="studio-round"><ArrowLeft size={20} /></button><span className="rounded-full bg-[#071E23]/90 px-4 py-2 text-sm text-[#F4EFE6]">{slide + 1} / {selected.images.length}</span><button onClick={() => changeSlide(1)} aria-label="Next image" className="studio-round"><ArrowRight size={20} /></button></div>}
          </div> : null}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6"><p className="max-w-xl text-sm text-[#A9C0BB]">{selected.description}</p>{selected.youtube && <a href={selected.youtube} target="_blank" rel="noopener noreferrer" className="studio-button studio-button-primary">Watch on YouTube <ArrowUpRight size={17} /></a>}</div>
        </div>}
      </dialog>
    </section>
  );
}
