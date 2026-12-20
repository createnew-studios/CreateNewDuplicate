
"use client";

import { useState } from "react";
import Image from "next/image";

import GallerySlider from "./GallerySlider";
import MediaModal from "./MediaModal";

// ==================== IMAGE DATA ====================

// Add or remove your images here
const images = [
  {
    title: "Map style 4",
    poster: "/mapImages/4.jpg",
  },
  {
    title: "Map style 5",
    poster: "/mapImages/5.jpg",
  },
  {
    title: "Map style 6",
    poster: "/mapImages/6.jpg",
  },
  {
    title: "Map style 7",
    poster: "/mapImages/7.jpg",
  },
  {
    title: "Map style 8",
    poster: "/mapImages/8.jpg",
  },
];

// ==================== MAIN IMAGE GALLERY ====================

export default function ImageGallery() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const activeImage =
    activeIndex !== null
      ? images[activeIndex]
      : null;

  const navigate = (direction: number) => {
    setActiveIndex((current) => {
      if (current === null) return null;

      return Math.max(
        0,
        Math.min(
          images.length - 1,
          current + direction
        )
      );
    });
  };

  return (
    <>
      {/* Image Gallery */}
      <GallerySlider
        title="Documentary Map Reel"
        description="Custom cartography, geographic visuals and map styles."
        items={images}
        onSelect={setActiveIndex}
      />

      {/* Image Preview Modal */}
      {activeImage && activeIndex !== null && (
        <MediaModal
          title={activeImage.title}
          onClose={() => setActiveIndex(null)}
          onPrevious={() => navigate(-1)}
          onNext={() => navigate(1)}
          hasPrevious={activeIndex > 0}
          hasNext={activeIndex < images.length - 1}
        >
          <div className="relative aspect-video w-full bg-black">

            {/* Full Image */}
            <Image
              key={activeIndex}
              src={activeImage.poster}
              alt={activeImage.title}
              fill
              sizes="100vw"
              className="object-contain"
            />

            {/* Image Title */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 md:p-7">
              <h3 className="text-lg font-semibold md:text-xl">
                {activeImage.title}
              </h3>
            </div>

            {/* Image Counter */}
            <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs backdrop-blur-md">
              {activeIndex + 1} / {images.length}
            </div>

          </div>
        </MediaModal>
      )}
    </>
  );
}
