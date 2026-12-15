import { ExternalLink } from "lucide-react";
import type { VariantProps } from "class-variance-authority";
import { Button, type buttonVariants } from "@/components/ui/button";
import { isPlaceholder } from "@/lib/placeholder";
import { cn } from "@/lib/utils";

interface GithubLinkProps {
  label: string;
  url: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  /** Layout classes, used in both states. */
  className?: string;
  /** Extra classes for the button, once it is a real link. */
  buttonClassName?: string;
}

/**
 * Link to this project's folder on GitHub. Until the repo is public the URL is a
 * [placeholder], so it shows as text instead of a link that goes nowhere.
 */
export function GithubLink({
  label,
  url,
  variant = "default",
  className,
  buttonClassName,
}: GithubLinkProps) {
  if (isPlaceholder(url)) {
    return (
      <p className={cn("max-w-xs text-sm", className)}>
        {label}: <span className="font-code">{url}</span>
      </p>
    );
  }
  return (
    <Button asChild variant={variant} className={cn("min-h-11", className, buttonClassName)}>
      <a href={url} target="_blank" rel="noreferrer">
        <ExternalLink aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}
