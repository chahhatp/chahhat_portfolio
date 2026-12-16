import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { emailHref } from "@/site/nav/navTargets";
import { HomeSection } from "./HomeSection";
import { headingId } from "./homeStyles";

/** Pale yellow pixel buttons on the dark card (spec §2 item 7). */
const CONTACT_BUTTON =
  "border-contact-ink bg-contact-ink font-heading text-foreground shadow-none hover:bg-contact-ink/90";

/** Spec §2 item 7: centred dark card with email, LinkedIn, GitHub and Résumé. No phone. */
export function ContactSection() {
  return (
    <HomeSection section="contact" className="pb-16 md:pb-24">
      <Card
        className="mx-auto max-w-xl items-center gap-4 rounded-none border-4 border-contact-border bg-contact-card px-5 py-8 text-center text-night-text shadow-none md:px-10"
        {...AVOID_MARKER}
      >
        <h2
          id={headingId("contact")}
          className="font-pixel text-3xl font-bold text-contact-ink md:text-4xl"
        >
          {content.sections.contact}
        </h2>
        <a
          href={emailHref()}
          className="inline-flex min-h-11 items-center text-base break-all text-white underline-offset-4 hover:underline"
        >
          {content.contact.email}
        </a>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild variant="pixel" className={CONTACT_BUTTON}>
            <a href={content.contact.linkedin} target="_blank" rel="noreferrer">
              {content.home.linkedin}
            </a>
          </Button>
          <Button asChild variant="pixel" className={CONTACT_BUTTON}>
            <a href={content.contact.github} target="_blank" rel="noreferrer">
              {content.home.github}
            </a>
          </Button>
          <Button asChild variant="pixel" className={CONTACT_BUTTON}>
            <a href={assetUrl(content.resumeUrl)} download>
              <Download aria-hidden="true" />
              {content.nav.resume}
            </a>
          </Button>
        </div>
      </Card>
    </HomeSection>
  );
}
