import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AdvantagesSection } from "@/components/sections/AdvantagesSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { StagesSection } from "@/components/sections/StagesSection";
import { SpecialistsSection } from "@/components/sections/SpecialistsSection";
import { StayConditionsSection } from "@/components/sections/StayConditionsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactsSection } from "@/components/sections/ContactsSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ScrollReveal><AboutSection /></ScrollReveal>
      <ServicesSection />
      <AdvantagesSection />
      <ProgramsSection />
      <StagesSection />
      <SpecialistsSection />
      <ScrollReveal><StayConditionsSection /></ScrollReveal>
      <ScrollReveal><ReviewsSection /></ScrollReveal>
      <ScrollReveal><FaqSection /></ScrollReveal>
      <ScrollReveal><ContactsSection /></ScrollReveal>
      <ContactForm />
    </div>
  );
}