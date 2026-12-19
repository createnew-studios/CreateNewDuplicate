"use client";
import {useRef} from "react";
import Image from "next/image";
import {ChevronLeft,ChevronRight,Play} from "lucide-react";
import Footer from "@/components/footer";
type Work={title:string;poster:string;url?:string};
const groups:{title:string;description:string;vertical?:boolean;items:Work[]}[]=[
{title:"Short-form Videos",description:"Vertical map storytelling and geography shorts.",vertical:true,items:[]},
{title:"Long-form Videos",description:"Full-length visual storytelling and documentary edits.",items:[{title:"Map animation workflow",poster:"/mapImages/1.jpg",url:"https://youtu.be/_89YYh8vEWQ"},{title:"Cinematic documentary animation",poster:"/mapImages/13.jpg",url:"https://youtu.be/zZdhnt3rEK0"}]},
{title:"Documentary Map Reel",description:"Custom cartography, geographic visuals and map styles.",items:[4,5,6,7,8].map(n=>({title:"Map style "+n,poster:"/mapImages/"+n+".jpg"}))},
{title:"Motion Graphics",description:"Cinematic motion and creative editing.",items:[{title:"Real estate animation",poster:"/mapImages/10.jpg",url:"https://www.youtube.com/watch?v=etUM_GKxEEU"}]}
];
function Gallery({group}:{group:typeof groups[number]}){
 const track=useRef<HTMLDivElement>(null);
 const scroll=(n:number)=>{const el=track.current;if(el)el.scrollBy({left:n*el.clientWidth*.8,behavior:"smooth"})};
 return <section className="border-t border-[#A9C0BB]/15 py-6"><div data-reveal="up" className="mb-4 flex items-center justify-between gap-4"><div><h2 className="text-xl font-semibold">{group.title}</h2><p className="mt-1 text-sm text-[#A9C0BB]">{group.description}</p></div><div className="flex gap-2">{[-1,1].map(n=><button key={n} onClick={()=>scroll(n)} aria-label={n<0?"Previous "+group.title:"Next "+group.title} className="rounded-full border border-[#A9C0BB]/25 bg-[#10343A] p-2 hover:bg-[#FFD3AE] hover:text-[#071E23]">{n<0?<ChevronLeft size={18}/>:<ChevronRight size={18}/>}</button>)}</div></div>
 <div ref={track} data-reveal="up" data-reveal-delay="1" className="flex snap-x gap-3 overflow-x-auto pb-3 [scrollbar-width:none]">{group.items.length?group.items.map(item=><article key={item.title} className={`shrink-0 snap-start ${group.vertical?"w-[145px] md:w-[180px]":"w-[250px] md:w-[300px]"}`}><div className={`group relative overflow-hidden rounded-lg bg-[#10343A] ${group.vertical?"aspect-[9/16]":"aspect-video"}`}><Image src={item.poster} alt={item.title} fill sizes="300px" className="object-cover transition duration-500 group-hover:scale-105"/>{item.url&&<a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={"Play "+item.title} className="absolute inset-0 grid place-items-center"><span className="rounded-full bg-black/50 p-3 text-white transition group-hover:bg-[#FFD3AE] group-hover:text-[#071E23]"><Play size={18} fill="currentColor"/></span></a>}</div><h3 className="mt-2 text-sm font-medium">{item.title}</h3></article>):Array.from({length:8},(_,i)=><div key={i} className="w-[145px] shrink-0 snap-start md:w-[180px]"><div className="grid aspect-[9/16] place-items-center rounded-lg border border-dashed border-[#A9C0BB]/25 bg-[#10343A]/50 text-xs text-[#A9C0BB]">Video slot {i+1}</div><p className="mt-2 text-xs text-[#A9C0BB]">Add your short</p></div>)}</div></section>
}
export default function WorksPage(){return <main className="min-h-screen bg-[#071E23] pt-32 text-[#F4EFE6]"><div className="mx-auto max-w-[1600px] px-5 pb-16 md:px-10"><p data-reveal="up" className="mb-3 text-xs uppercase tracking-[.25em] text-[#FFD3AE]">Create New portfolio</p><h1 data-reveal="up" className="mb-8 text-5xl font-semibold tracking-tight md:text-7xl">Selected works.</h1>{groups.map(group=><Gallery key={group.title} group={group}/>)}</div><Footer id="footer"/></main>}
