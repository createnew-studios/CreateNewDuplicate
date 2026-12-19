import type { Metadata } from "next";
import VideoShowcase from "@/components/videoShowcase";
import Footer from "@/components/footer";

export const metadata: Metadata = { title: "Our Work | Create New" };

export default function WorksPage() {
  return (
    <main id="main-content">
      <VideoShowcase id="work" full />
      <Footer id="footer" />
    </main>
  );
}
