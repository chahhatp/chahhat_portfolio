import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { MeadowCanvas } from "@/site/meadow/MeadowCanvas";
import { sectionHref } from "@/site/nav/navTargets";
import { SkipToWorkButton } from "@/site/recruiter/SkipToWork";
import { HERO_ID } from "@/site/sections";

/** Two words on phones (CHAHHAT / PANDIT), one line from md up. The space keeps the accessible name whole. */
function NameLines() {
  const [first, ...rest] = content.name.split(" ");
  return (
    <>
      <span className="block md:inline">{first}</span>{" "}
      <span className="block md:inline">{rest.join(" ")}</span>
    </>
  );
}

const NAME =
  "font-pixel text-[56px] leading-none font-bold tracking-[4px] uppercase md:text-7xl lg:text-[104px]";

/** Spec §2 item 2: the floating name, tagline, the two main buttons and "Skip to work". */
export function Hero() {
  return (
    <section id={HERO_ID} className="theme-pixel relative flex min-h-svh flex-col bg-transparent">
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-24 pb-48 text-center md:pb-56">
        {/* Marked so butterflies and fireflies turn pale while they pass behind the name. */}
        <div {...AVOID_MARKER} className="px-5 py-8">
          <div className="relative">
            {/* Faint ground shadow: shrinks while the name rises (motion stops under reduced motion). */}
            <p
              aria-hidden="true"
              className={`${NAME} pointer-events-none absolute inset-x-0 top-[34px] animate-ground text-foreground/10 select-none`}
            >
              <NameLines />
            </p>
            <h1 className={`${NAME} relative animate-float text-white text-shadow-hero`}>
              <NameLines />
            </h1>
          </div>
          <p className="mt-8 font-mono text-base font-bold text-balance text-white text-shadow-tagline md:text-[22px]">
            {/* Phones: role and pitch on their own lines; md+: one line joined by " · ". */}
            {content.tagline.split(" · ").map((part, i) => (
              <span key={part} className="block md:inline">
                {i > 0 && <span className="hidden md:inline"> · </span>}
                {part}
              </span>
            ))}
          </p>
        </div>
        <div className="mt-8 flex w-full max-w-sm flex-col gap-4 sm:w-auto sm:max-w-none sm:flex-row">
          <Button asChild variant="pixel" className="font-heading text-base">
            <a href={sectionHref("work")}>{content.home.viewWork}</a>
          </Button>
          <Button
            asChild
            variant="pixel"
            className="bg-card font-heading text-base hover:bg-card/90"
          >
            <a href={assetUrl(content.resumeUrl)} download>
              <Download aria-hidden="true" />
              {content.nav.resume}
            </a>
          </Button>
        </div>
        <div {...AVOID_MARKER}>
          <SkipToWorkButton className="mt-5" />
        </div>
      </div>
      <MeadowCanvas />
    </section>
  );
}
