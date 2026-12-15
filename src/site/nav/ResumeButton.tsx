import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { cn } from "@/lib/utils";

/** Downloads public/resume.pdf; always one click away (spec §2, item 1). */
export function ResumeButton({ className }: { className?: string }) {
  return (
    <Button asChild variant="pixel" className={cn("font-heading text-base", className)}>
      <a href={assetUrl(content.resumeUrl)} download>
        <Download aria-hidden="true" />
        {content.nav.resume}
      </a>
    </Button>
  );
}
