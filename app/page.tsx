import AboutOwners from "@/components/aboutUs";
import ContactForm from "@/components/contactSection";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero";
import VideoShowcase from "@/components/videoShowcase";
import ChannelsWorkedWith from "@/components/channelsWorkedWith";
import ClientTestimonials from "@/components/clientTestimonials";
import FrequentlyAskedQuestions from "@/components/frequentlyAskedQuestions";

export default function Home() {
  return <main className="relative overflow-x-clip bg-[#071E23]">
    <HeroSection id="home" />
    <VideoShowcase id="work" />
    <ChannelsWorkedWith />
    <ClientTestimonials />
    <section id="about"><AboutOwners /></section>
    <section id="contact"><ContactForm /></section>
    <FrequentlyAskedQuestions />
    <Footer id="footer" />
  </main>;
}