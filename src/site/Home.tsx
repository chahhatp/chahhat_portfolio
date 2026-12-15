import { content } from "@/content";
import { Creatures } from "@/site/creatures/Creatures";
import { CustomCursor } from "@/site/cursor/CustomCursor";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { GardenCanvas } from "@/site/garden/GardenCanvas";
import { MeadowCanvas } from "@/site/meadow/MeadowCanvas";
import { SkyCanvas } from "@/site/sky/SkyCanvas";

export default function Home() {
  return (
    <>
      <SkyCanvas />
      {/* TODO: remove min-h once the real sections give the page its height. */}
      <main className="relative min-h-[400vh]">
        <section className="relative min-h-svh">
          <MeadowCanvas />
          <div className="relative mx-auto max-w-3xl px-5 py-16" {...AVOID_MARKER}>
            <h1 className="font-pixel text-5xl font-bold">{content.name}</h1>
            <p className="mt-4">{content.tagline}</p>
          </div>
        </section>
        <GardenCanvas />
      </main>
      <Creatures />
      <CustomCursor />
    </>
  );
}
