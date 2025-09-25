import Image from "next/image";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import IndustriesSection from "./components/IndustriesSection";
import SkillsSection from "./components/skillSection";
import CaseStudiesSection from "./components/caseSection";
import ContactSection from "./components/ContactSection";
import TestimonialsSection from "./components/TestimonalSection";
import GrowthMethodologySection from "./components/GrownMethodSection";

export default function Home() {
  return (
      <div className="min-h-screen bg-white">
            <HeroSection />
            <AboutSection />
            <IndustriesSection />
            <SkillsSection />
            <CaseStudiesSection />
            <GrowthMethodologySection />
            <TestimonialsSection />
            <ContactSection />
        </div>
  );
}
