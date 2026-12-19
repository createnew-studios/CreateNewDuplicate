import HeroSection from "@/components/hero";
import VideoShowcase from "@/components/videoShowcase";
import AboutOwners from "@/components/aboutUs";
import ContactForm from "@/components/contactSection";
import Footer from "@/components/footer";
import { ChannelStrip, TestimonialsSection, FAQSection } from "@/components/studioSections";

export default function Home() {
  return (
    <main id="main-content" className="relative">
      <HeroSection id="home" />
      <VideoShowcase id="work" />
      <ChannelStrip />
      <TestimonialsSection />
      <section id="about"><AboutOwners /></section>
      <FAQSection />
      <ContactForm />
      <Footer id="footer" />
    </main>
  );
}
