"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const links = [
  { label: "Home", href: "/#home" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];

export default function TopBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
      <nav aria-label="Main navigation" className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-3 rounded-2xl border border-[#A9C0BB]/20 bg-[#071E23]/90 px-4 shadow-xl backdrop-blur-xl sm:px-6">
        <Link href="/#home" onClick={() => setOpen(false)} aria-label="Create New home" className="shrink-0">
          <Image src="/CnLogo1.png" alt="Create New logo" width={160} height={60} priority className="h-16 w-auto max-w-[155px] object-contain sm:h-[72px] sm:max-w-[180px]" />
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map(link => <Link key={link.href} href={link.href} className="text-sm font-medium text-[#A9C0BB] transition hover:text-[#FFD3AE]">{link.label}</Link>)}
        </div>
        <Link href="/#contact" className="studio-button studio-button-primary studio-nav-cta" onClick={() => setOpen(false)}>Chat with us <ArrowUpRight size={16} /></Link>
        <button className="rounded-lg p-3 text-[#F4EFE6] hover:bg-[#10343A] lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
        {open && <div id="mobile-navigation" className="absolute inset-x-0 top-full mt-3 flex flex-col gap-1 rounded-2xl border border-[#A9C0BB]/20 bg-[#10343A] p-5 shadow-2xl lg:hidden">
          {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-[#F4EFE6] hover:bg-[#071E23] hover:text-[#FFD3AE]">{link.label}</Link>)}
          <Link href="/#contact" onClick={() => setOpen(false)} className="studio-button studio-button-primary mt-2">Chat with us <ArrowUpRight size={16} /></Link>
        </div>}
      </nav>
    </header>
  );
}
