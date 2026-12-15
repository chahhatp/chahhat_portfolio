import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { content } from "@/content";
import { isPlaceholder } from "@/lib/placeholder";

const copy = content.howIBuiltThis;

/** Link to the site's source, or the placeholder as plain text until the repo is public. */
function SourceLink() {
  if (isPlaceholder(content.sourceUrl)) {
    return (
      <p className="text-sm text-muted-foreground">
        {copy.sourceLabel}: {content.sourceUrl}
      </p>
    );
  }
  return (
    <Button asChild variant="pixel">
      <a href={content.sourceUrl} target="_blank" rel="noreferrer">
        {copy.sourceLabel}
      </a>
    </Button>
  );
}

/** Footer link that opens a short engineering tour for technical recruiters (spec §2, item 8). */
export function HowIBuiltThis() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" className="min-h-11 font-heading text-base text-inherit">
          {copy.trigger}
        </Button>
      </DialogTrigger>
      {/* Portalled out of the page wrapper, so it carries its own theme. */}
      <DialogContent showCloseButton={false} className="theme-pixel border-4 border-foreground">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
          {copy.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <DialogFooter className="items-center gap-3 sm:justify-between">
          <SourceLink />
          <DialogClose asChild>
            <Button variant="outline" className="min-h-11">
              {copy.close}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
