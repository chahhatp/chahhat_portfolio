import { Creatures } from "@/site/creatures/Creatures";
import { CustomCursor } from "@/site/cursor/CustomCursor";
import { Footer } from "@/site/Footer";
import { GardenCanvas } from "@/site/garden/GardenCanvas";
import { AboutSection } from "@/site/home/AboutSection";
import { ContactSection } from "@/site/home/ContactSection";
import { ExperienceSection } from "@/site/home/ExperienceSection";
import { Hero } from "@/site/home/Hero";
import { SkillsSection } from "@/site/home/SkillsSection";
import { WorkSection } from "@/site/home/WorkSection";
import { Nav } from "@/site/nav/Nav";
import { StickyBar } from "@/site/nav/StickyBar";
import { useRecruiterMode } from "@/site/recruiter/recruiterContext";
import { RecruiterBar } from "@/site/recruiter/RecruiterBar";
import { SkipLink } from "@/site/recruiter/SkipToWork";
import { SkyCanvas } from "@/site/sky/SkyCanvas";

export default function Home() {
  const recruiter = useRecruiterMode();
  return (
    <>
      <SkipLink />
      <SkyCanvas />
      {/* Recruiter mode swaps the nav and the sticky bar for its own slim bar. */}
      {recruiter.active ? <RecruiterBar /> : <Nav />}
      {!recruiter.active && <StickyBar />}
      <main className="relative">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <ExperienceSection />
        <ContactSection />
        <GardenCanvas />
      </main>
      <Footer />
      <Creatures />
      <CustomCursor />
    </>
  );
}
