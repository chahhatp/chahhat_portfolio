import { content } from "@/content";
import { Creatures } from "@/site/creatures/Creatures";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { CustomCursor } from "@/site/cursor/CustomCursor";
import { Footer } from "@/site/Footer";
import { GardenCanvas } from "@/site/garden/GardenCanvas";
import { MeadowCanvas } from "@/site/meadow/MeadowCanvas";
import { Nav } from "@/site/nav/Nav";
import { StickyBar } from "@/site/nav/StickyBar";
import { PlaceholderSection } from "@/site/PlaceholderSection";
import { useRecruiterMode } from "@/site/recruiter/recruiterContext";
import { RecruiterBar } from "@/site/recruiter/RecruiterBar";
import { SkipLink, SkipToWorkButton } from "@/site/recruiter/SkipToWork";
import { HERO_ID } from "@/site/sections";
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
        <section id={HERO_ID} className="relative min-h-svh">
          <MeadowCanvas />
          <div className="relative mx-auto max-w-3xl px-5 py-16" {...AVOID_MARKER}>
            <h1 className="font-pixel text-5xl font-bold">{content.name}</h1>
            <p className="mt-4">{content.tagline}</p>
            <SkipToWorkButton className="mt-6" />
          </div>
        </section>
        <PlaceholderSection section="about" />
        <PlaceholderSection section="skills" />
        <PlaceholderSection section="work" />
        <PlaceholderSection section="experience" />
        <PlaceholderSection section="contact" />
        <GardenCanvas />
      </main>
      <Footer />
      <Creatures />
      <CustomCursor />
    </>
  );
}
