"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

type Client = {
  name: string;
  logo: string;
  company?: string;
  wide?: boolean;
};

// Add more confirmed clients here with their logo saved in /public/clientLogos.
const clients: Client[] = [
  { name: "La Minute Géographie", logo: "/clientLogos/la-minute-geographie.jpg" },
  { name: "TopQuest", logo: "/clientLogos/topquest.jpg" },
  { name: "Geo Vantra", logo: "/clientLogos/geovantra.jpg" },
  { name: "Lifemap Insights", logo: "/clientLogos/life-map-insights.jpg" },
  { name: "Atlanta Track Club", logo: "/clientLogos/atlanta-track-club.jpg" },
  { name: "Glore", logo: "/clientLogos/glore.jpg" },
  { name: "Unmapped Geography", logo: "/clientLogos/unmappedgeo.jpg" },
  {
    name: "Rob Cook",
    company: "Eleventh Hour Motion Pictures",
    logo: "/clientLogos/eleventh-hour-motion-pictures.png",
    wide: true,
  },
  { name: "Talk Of The Globe", logo: "/clientLogos/talk-of-the-globe.jpg" },
  { name: "The Hidden Atlas", logo: "/clientLogos/the-hidden-atlas.jpg" },
];

export default function ChannelsWorkedWith() {
  const reduced = useReducedMotion();

  return (
    <section className="overflow-hidden border-b border-[#A9C0BB]/15 bg-[#071E23] py-16 text-[#F4EFE6]">
      <h2 data-reveal="up" className="text-center text-sm font-medium text-[#A9C0BB]">
        Clients &amp; channels we&apos;ve worked with
      </h2>

      <div data-reveal="fade" data-reveal-delay="1" className="mx-auto mt-6 max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <motion.div
          className="flex w-max motion-reduce:!transform-none"
          animate={reduced ? { x: 0 } : { x: ["0%", "-50%"] }}
          transition={{ duration: 38, ease: "linear", repeat: Infinity }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className={`flex shrink-0 items-center gap-10 pr-10 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
              aria-hidden={copy === 1}
            >
              {clients.map((client) => (
                <div
                  key={client.name}
                  className="flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-semibold"
                >
                  {client.wide ? (
                    <Image
                      src={client.logo}
                      alt=""
                      width={425}
                      height={102}
                      sizes="132px"
                      className="h-auto w-[132px] shrink-0 object-contain"
                    />
                  ) : (
                    <Image
                      src={client.logo}
                      alt=""
                      width={160}
                      height={160}
                      sizes="40px"
                      className="size-10 shrink-0 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <span className="block">{client.name}</span>
                    {client.company && (
                      <span className="block text-xs font-normal text-[#A9C0BB]">
                        {client.company}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
