
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import AnimatedButton from "./animatedButton";

const navLinks = [
  { name: "Home", section: "home" },
  { name: "Works", section: "work" },
  { name: "Testimonials", section: "testimonials" },
  { name: "About", section: "about" },
  { name: "FAQs", section: "faq" },
  { name: "Contact", section: "contact" },
] as const;

type NavName = (typeof navLinks)[number]["name"];

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollSection, setScrollSection] = useState<NavName>("Home");
  const pathname = usePathname();
  const activeSection = pathname === "/works" ? "Works" : scrollSection;
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Use the actual section positions, not menu order (Contact and FAQs
  // appear in a different order on the home page).
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navLinks.flatMap(({ name, section }) => {
      const element = document.getElementById(section);
      return element ? [{ name, element }] : [];
    });
    let frame = 0;
    const update = () => {
      frame = 0;
      const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 100;
      const line = Math.min(
        window.innerHeight - 1,
        Math.max(headerBottom + 24, window.innerHeight * 0.35)
      );
      let current: NavName = "Home";
      let closestTop = -Infinity;
      for (const { name, element } of sections) {
        const top = element.getBoundingClientRect().top;
        if (top <= line && top >= closestTop) {
          current = name;
          closestTop = top;
        }
      }
      setScrollSection(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    for (const { element } of sections) observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [pathname]);

  // One persistent underline slides/resizes between the measured buttons.
  // Measuring the rendered label keeps it centered regardless of font or width.
  useLayoutEffect(() => {
    const nav = desktopNavRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;
    const update = () => {
      const button = nav.querySelector<HTMLElement>('[aria-current]');
      if (!button || nav.clientWidth === 0) {
        indicator.style.opacity = "0";
        return;
      }
      const width = Math.min(28, Math.max(16, button.offsetWidth * 0.52));
      const left = button.getBoundingClientRect().left - nav.getBoundingClientRect().left;
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${left + (button.offsetWidth - width) / 2}px)`;
      indicator.style.opacity = "1";
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    for (const button of nav.querySelectorAll("button")) observer.observe(button);
    return () => observer.disconnect();
  }, [activeSection]);

  const currentValue = (name: NavName) =>
    activeSection === name ? (pathname === "/works" ? "page" : "location") : undefined;

  // Original working scroll functionality
  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);

    if (pathname !== "/") {
      window.location.assign(`/#${sectionId}`);
      return;
    }

    const section = document.getElementById(sectionId);

    if (section) {
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - 100,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });

      window.history.pushState(null, "", `/#${sectionId}`);
    }
  };

  // Handle navigation
  const handleNavigation = (name: NavName) => {
    if (name === "Works") {
      window.dispatchEvent(new Event("create-new:leave-showreel"));
      setMenuOpen(false);
      window.location.assign("/works");
      return;
    }

    if (name === "Home") {
      scrollToSection("home");
      return;
    }

    if (name === "Testimonials") { scrollToSection("testimonials"); return; }
    if (name === "About") { scrollToSection("about"); return; }
    if (name === "FAQs") { scrollToSection("faq"); return; }
    if (name === "Contact") {
      scrollToSection("contact");
    }
  };

  return (
    <header ref={headerRef} className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-4">

      <nav className="relative max-w-7xl mx-auto flex items-center justify-between px-5 md:px-7 py-0 rounded-2xl border border-[#A9C0BB]/15 bg-[#071E23]/50 backdrop-blur-lg">

        {/* Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center"
          aria-label="Go to homepage"
        >
          <Image
            src="/CnLogo1.png"
            alt="Logo"
            width={160}
            height={60}
            priority
            className="h-20 w-auto md:h-20"
          />
        </button>

        {/* Desktop Navigation */}
        <div ref={desktopNavRef} className="hidden lg:flex items-center gap-5 absolute left-1/2 -translate-x-1/2">

          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.name)}
              aria-current={currentValue(link.name)}
              className={`text-sm transition-colors duration-[400ms] motion-reduce:transition-none hover:text-[#FFD3AE] ${activeSection === link.name ? "text-[#FFD3AE]" : "text-[#A9C0BB]"}`}
            >
              {link.name}
            </button>
          ))}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-0 h-0.5 rounded-full bg-[#FFD3AE] opacity-0 transition-[transform,width,opacity] duration-[400ms] ease-[cubic-bezier(0.45,0,0.2,1)] motion-reduce:transition-none"
          />

        </div>

        {/* Chat Button - Desktop */}
        <AnimatedButton text="Chat with us" />
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden text-[#F4EFE6] p-2"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full mt-3 p-5 rounded-2xl border border-[#A9C0BB]/15 bg-[#10343A] shadow-2xl lg:hidden">

            <div className="flex flex-col gap-1">

              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavigation(link.name)}
                  aria-current={currentValue(link.name)}
                  className={`w-full text-left px-4 py-3 rounded-xl hover:bg-[#071E23] hover:text-[#FFD3AE] transition-colors duration-[400ms] motion-reduce:transition-none ${activeSection === link.name ? "text-[#FFD3AE]" : "text-[#F4EFE6]"}`}
                >
                  <span className="relative inline-block">
                    {link.name}
                    <span aria-hidden="true" className={`absolute -bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-[#FFD3AE] transition-opacity duration-[400ms] motion-reduce:transition-none ${activeSection === link.name ? "opacity-100" : "opacity-0"}`} />
                  </span>
                </button>
              ))}

            </div>

            {/* Mobile Chat Button */}
            <AnimatedButton text="Chat with us" />
          </div>
        )}

      </nav>
    </header>
  );
}
