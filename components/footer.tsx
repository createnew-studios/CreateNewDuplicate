
import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";

type Social = {
  name: string;
  href: string;
  bg: string;
  icon: ReactNode;
};

const socials: Social[] = [
  {
    name: "YouTube",
    href: "https://youtube.com/@CreateNew",
    bg: "bg-[#e11d1d]",
    icon: <path d="M8 6.5v11l9-5.5z" />,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/create__new4",
    bg: "bg-gradient-to-tr from-[#fdc468] via-[#e1306c] to-[#6b3fd1]",
    icon: (
      <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.3 5.8a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2z" />
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/create-new",
    bg: "bg-[#0a66c2]",
    icon: (
      <path d="M4.5 9h3.5v11H4.5zM6.25 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.5c.5-.9 1.7-1.8 3.4-1.8 3.5 0 4.1 2.3 4.1 5.3V20h-3.5v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H10z" />
    ),
  },
];


export default function Footer({ id }: { id: string }) {
  return (
    <footer
      id={id}
      className="relative w-full overflow-hidden text-white"
    >
      {/* Subtle Background Glow */}

      <div className="relative mx-auto max-w-7xl px-6 pb-6 pt-14 sm:px-10 lg:px-12">

        {/* Main Footer */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">

          {/* Brand Section */}
          <div data-reveal="up" className="flex flex-col items-center text-center lg:items-start lg:text-left">

            <div className="flex items-center gap-4">
              <Image
                src="/CnLogo1.png"
                alt="Create New Logo"
                width={160}
                height={60}
                className="h-16 w-auto object-contain sm:h-20"
              />

              <span className="h-10 w-px bg-white/15" />

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Create New
                <span className="text-teal-400">.</span>
              </h2>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              Creating digital experiences that matter.
            </p>
          </div>

          {/* Social Media Section */}
          <nav
            data-reveal="up"
            data-reveal-delay="1"
            aria-label="Social profiles"
            className="w-full lg:ml-auto lg:w-auto"
          >
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px flex-1 bg-white/10 lg:hidden" />

              <h3 className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
                Connect with us
              </h3>

              <span className="h-px flex-1 bg-white/10" />
            </div>

            {/* Exactly Three Social Cards */}
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">

              {socials.map((s) => (
                <li key={s.name}>
                  <Link
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.name}`}
                    className="group relative flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-teal-400/[0.05] hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 lg:min-w-[150px]"
                  >
                    {/* Icon and Arrow */}
                    <div className="flex items-center justify-between gap-6">

                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl ${s.bg} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="h-5 w-5 fill-white"
                        >
                          {s.icon}
                        </svg>
                      </span>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-400"
                      >
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>

                    </div>

                    {/* Social Details */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-sm font-semibold text-white/90 transition-colors group-hover:text-teal-400">
                        {s.name}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}

            </ul>
          </nav>
        </div>

        {/* Bottom Footer */}
        <div data-reveal="fade" className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">

          <p className="text-xs tracking-wide text-white/40">
            © {new Date().getFullYear()} Create New. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-white/40">
            <span>Built with passion</span>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="h-4 w-4 text-teal-400"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
          </div>

        </div>
      </div>
    </footer>
  );
}
