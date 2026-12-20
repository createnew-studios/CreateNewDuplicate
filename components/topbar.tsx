
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import AnimatedButton from "./animatedButton";

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "Works", href: "/works" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "About", href: "/#about" },
    { name: "FAQs", href: "/#faq" },
    { name: "Contact", href: "/#contact" },
  ];

  // Original working scroll functionality
  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);

    if (pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const section = document.getElementById(sectionId);

    if (section) {
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - 100,
        behavior: "smooth",
      });

      window.history.pushState(null, "", `/#${sectionId}`);
    }
  };

  // Handle navigation
  const handleNavigation = (name: string) => {
    if (name === "Works") {
      window.dispatchEvent(new Event("create-new:leave-showreel"));
      setMenuOpen(false);
      window.location.href = "/works";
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
    <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-4">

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
        <div className="hidden lg:flex items-center gap-5 absolute left-1/2 -translate-x-1/2">

          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.name)}
              className="text-sm text-[#A9C0BB] hover:text-[#FFD3AE] transition-colors duration-300"
            >
              {link.name}
            </button>
          ))}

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
                  className="w-full text-left px-4 py-3 rounded-xl text-[#F4EFE6] hover:bg-[#071E23] hover:text-[#FFD3AE] transition-all duration-300"
                >
                  {link.name}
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
