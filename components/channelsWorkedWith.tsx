"use client";
import {motion,useReducedMotion} from "framer-motion";
import Image from "next/image";
const channels:{name:string;logo?:string}[]=[]; // Add confirmed channel names and logos.
export default function ChannelsWorkedWith(){
 const reduced=useReducedMotion();
 const items=channels.length?channels:Array.from({length:8},(_,i)=>({name:"Channel "+(i+1),logo:undefined}));
 return <section className="overflow-hidden border-b border-[#A9C0BB]/15 bg-[#071E23] py-16 text-[#F4EFE6]">
 <h2 className="text-center text-sm font-medium text-[#A9C0BB]">The channels we&apos;ve animated for</h2>
 <div className="mx-auto mt-6 max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
 <motion.div className="flex w-max" animate={reduced?{x:0}:{x:["0%","-50%"]}} transition={{duration:28,ease:"linear",repeat:Infinity}}>
 {[0,1].map(copy=><div key={copy} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={copy===1}>{items.map((item,i)=><div key={i} className="flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-semibold">{item.logo?<Image src={item.logo} alt="" width={32} height={32} className="rounded-full object-cover"/>:<span className="grid size-8 place-items-center rounded-full border border-[#A9C0BB]/30 bg-[#10343A] text-xs text-[#FFD3AE]">{i+1}</span>}{item.name}</div>)}</div>)}
 </motion.div></div>{!channels.length&&<p className="mt-5 text-center text-xs text-[#A9C0BB]">Preview logos · replace with confirmed collaborators</p>}</section>
}