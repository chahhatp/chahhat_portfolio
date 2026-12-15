import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { PixelSprite } from "@/site/art/PixelSprite";
import { butterflyPixels } from "@/site/creatures/butterflies";
import { EVENING_SKY, SkyCanvas } from "@/site/sky/SkyCanvas";

/** The lost butterfly: shape C, pink palette, small scale. */
const LOST_BUTTERFLY = butterflyPixels({ shape: 3, palette: 0, scale: 0 }, false);

/** Pixel 404 page for unknown routes (spec §2b). */
export default function NotFound() {
  useDocumentMeta(content.notFound.pageTitle);
  return (
    <div className="theme-pixel grid min-h-svh place-items-center bg-transparent px-5">
      <SkyCanvas fixedProgress={EVENING_SKY} />
      <main className="flex max-w-md flex-col items-center gap-6 border-4 border-foreground bg-card p-8 text-center shadow-[8px_8px_0_var(--foreground)]">
        <PixelSprite
          pixels={LOST_BUTTERFLY}
          scale={8}
          className="animate-bounce motion-reduce:animate-none"
        />
        <h1 className="font-heading text-3xl font-bold">{content.notFound.title}</h1>
        <Button asChild variant="pixel" className="font-heading">
          <Link to="/">{content.notFound.homeLink}</Link>
        </Button>
      </main>
    </div>
  );
}
