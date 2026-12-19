import BenefitsSection from "@/components/benefitsSection";
import CallToAction from "@/components/callToAction";
import ContactForm from "@/components/contactSection";
import CursorGradient from "@/components/cursorGradient";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero";
import ProcessSection from "@/components/processSection";
import ProjectsSection from "@/components/projectsSection";
import ServiceSection from "@/components/serviceSection";
import SkillsComponent from "@/components/skillsSection";
import TestimonialsSection from "@/components/videoShowcase";
import TopBar from "@/components/topbar";
import VideoShowcase from "@/components/videoShowcase";
import AboutOwners from "@/components/aboutUs";

/**
 * COLOUR THEME
 *  Background #071E23 · Surface #10343A · Text #F4EFE6 · Accent #FFD3AE · Muted #A9C0BB
 *  (Tailwind arbitrary values below, e.g. bg-[#071E23]. Search and replace to change.)
 */

export default function Home() {
  return (
    <main className="relative">
      <div className="relative z-10">
        <HeroSection id="home"/>
        <VideoShowcase id="testimonials"/>
        <AboutOwners />
        <ContactForm />
        <Footer id="contact"/>
        {/* <TopBar /> */}
        {/* <ServiceSection id="services"/> */}
        {/* <BenefitsSection id="benefits"/> */}
        {/* <ProcessSection id="approach"/> */}
        {/* <SkillsComponent id="skills"/> */}
        {/* <ProjectsSection id="projects"/> */}
        {/* <CallToAction id="cta"/> */}
      </div>
    </main>
  );
}