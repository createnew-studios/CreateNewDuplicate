"use client";
import {useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {ArrowLeft,ArrowRight} from "lucide-react";
type Review={quote?:string;name:string;detail?:string;rating?:number};
// Add the remaining clients' approved feedback when it is received.
const reviews:Review[]=[
  {
    "quote": "Great job!! 10/10 would recommend. Can't wait to work more with him. Did exactly what I asked and took the time to get to know my vision for the project. He even did multiple revisions to make sure I was happy. Could not be more pleased with this work!",
    "name": "cenglish972",
    "detail": "On Fiverr",
    "rating": 5
  },
  {
    "quote": "Professional and fast!",
    "name": "alextamas2024",
    "detail": "On Fiverr",
    "rating": 5
  },
  {
    "quote": "very good work, and active communication",
    "name": "alilmi",
    "detail": "On Fiverr",
    "rating": 5
  },
  {
    "quote": "Great experience everything delivered on time and with details.",
    "name": "kosmet",
    "detail": "On Fiverr",
    "rating": 5
  },
  {
    "name": "Hasnain",
    "detail": "TopQuest"
  },
  {
    "name": "Gabriel Villaret",
    "detail": "La Minute Géographie"
  },
  {
    "name": "Shabaaz",
    "detail": "Glore"
  },
  {
    "name": "Geo Vantra",
    "detail": "YouTube"
  },
  {
    "name": "Lifemap Insights",
    "detail": "YouTube"
  },
  {
    "name": "Atlanta Track Club",
    "detail": "YouTube"
  },
  {
    "name": "Unmapped Geography",
    "detail": "YouTube"
  },
  {
    "name": "Talk Of The Globe",
    "detail": "YouTube"
  },
  {
    "name": "The Hidden Atlas",
    "detail": "YouTube"
  }
];
export default function ClientTestimonials(){
 const items=reviews;
 const [index,setIndex]=useState(0);
 const reduced=useReducedMotion();
 const move=(n:number)=>setIndex(i=>(i+n+items.length)%items.length);
 return <section id="testimonials" className="overflow-hidden bg-[#071E23] px-6 py-20 text-[#F4EFE6]" aria-label="Client testimonials">
 <div className="mx-auto max-w-7xl"><div className="flex items-end justify-between gap-4"><div><p className="mb-4 text-sm text-[#A9C0BB]">• Client testimonials</p><h2 className="text-4xl font-semibold tracking-tight md:text-6xl">What clients <span className="text-[#A9C0BB]">say.</span></h2></div><div className="flex gap-2">{[-1,1].map(n=><button key={n} onClick={()=>move(n)} aria-label={n<0?"Previous review":"Next review"} className="rounded-full border border-[#A9C0BB]/30 bg-[#10343A] p-3 hover:bg-[#FFD3AE] hover:text-[#071E23]">{n<0?<ArrowLeft size={20}/>:<ArrowRight size={20}/>}</button>)}</div></div>
 <div className="relative mt-8 h-[480px] overflow-hidden sm:h-[410px] [perspective:1000px]" onKeyDown={e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)}} tabIndex={0} aria-label="Review carousel">
 {items.map((item,i)=>{let d=(i-index+items.length)%items.length;if(d>items.length/2)d-=items.length;const a=Math.abs(d);return <motion.div key={i} initial={false} animate={{x:d===0?"0%":(Math.sign(d)*(95+(a-1)*48))+"%",scale:a===0?1:Math.max(.32,.64-(a-1)*.13),rotateY:d===0?0:-Math.sign(d)*42,opacity:a===0?1:a>3?0:Math.max(.08,.65-a*.15)}} transition={reduced?{duration:0}:{type:"spring",stiffness:110,damping:22}} style={{zIndex:10-a}} className="absolute inset-0 m-auto h-fit min-h-[260px] w-[85%] max-w-[420px] rounded-xl border border-[#A9C0BB]/20 bg-[#10343A] p-6 shadow-xl" aria-hidden={d!==0} onClick={()=>setIndex(i)}>
 {item.quote ? <blockquote className="text-lg font-medium leading-relaxed md:text-xl">{item.quote}</blockquote> : <p className="text-lg font-medium leading-relaxed text-[#A9C0BB]" aria-label="Review pending">Feedback coming soon</p>}<div className="mt-6 flex justify-between gap-2 border-t border-[#A9C0BB]/20 pt-4 text-sm"><div><strong>{item.name}</strong><p className="text-[#A9C0BB]">{item.detail}</p></div>{item.rating&&<span>★ {item.rating.toFixed(1)}</span>}</div></motion.div>})}
 <motion.div className="absolute inset-0 z-20 touch-pan-y" drag="x" dragConstraints={{left:0,right:0}} dragElastic={0} onDragEnd={(_,info)=>{if(Math.abs(info.offset.x)>40)move(info.offset.x<0?1:-1)}} aria-hidden="true"/>
 </div><p className="text-center text-xs text-[#A9C0BB]" aria-live="polite">{index+1} / {items.length}</p></div></section>
}