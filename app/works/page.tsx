
import ShortVideos from "@/components/works/ShortVideos";
import LongVideos from "@/components/works/LongVideos";
import DocumentaryMapVideos from "@/components/works/DocumentaryMapVideos";
import Footer from "@/components/footer";
import GeographyThumbnails from "@/components/works/GeographyThumbnails";

export default function WorksPage() {
  return (
    <main className="min-h-screen bg-[#071E23] pt-28 text-white md:pt-32">
      <div className="mx-auto max-w-[1800px] px-5 pb-20 md:px-10 lg:px-12">

        {/* Page Heading */}
        <header data-reveal="up" data-reveal-on-load data-reveal-state="entered" className="pb-10 md:pb-12">
          <h1 className="text-5xl font-bold leading-none tracking-[-0.06em] sm:text-6xl md:text-8xl">
            Selected Work.
          </h1>

          <p className="mt-5 max-w-[680px] text-sm leading-relaxed text-[#A3A3A3] md:text-lg">
            Custom map animations crafted using GEOlayers 3 and
            After Effects for YouTube channels, documentaries,
            and vertical Shorts.
          </p>
        </header>

        {/* Short-form Videos */}
        <ShortVideos />

        {/* Long-form Videos */}
        <LongVideos />

        {/* Documentary Map Videos */}
        <DocumentaryMapVideos />

        {/* Motion Graphics */}
        <LongVideos
          title="Motion Graphics"
          description="Cinematic motion and creative editing."
          videos={[
            {
              title: "Real estate animation",
              poster: "/mapImages/10.jpg",
              url: "https://www.youtube.com/watch?v=etUM_GKxEEU",
            },
            {
              title: "Coming soon",
              poster: "",
              url: "",
              placeholder: true,
            },
            {
              title: "Coming soon",
              poster: "",
              url: "",
              placeholder: true,
            },
          ]}
        />

        {/* Real Estate */}
        <LongVideos
          title="Real Estate"
          description="Property and location animations."
          videos={[
            {
              title: "Coming soon",
              poster: "",
              url: "",
              placeholder: true,
            },
            {
              title: "Coming soon",
              poster: "",
              url: "",
              placeholder: true,
            },
            {
              title: "Coming soon",
              poster: "",
              url: "",
              placeholder: true,
            },
          ]}
        />

        {/* Geography Thumbnails */}
        <GeographyThumbnails />

      </div>

      <Footer id="footer" />
    </main>
  );
}
