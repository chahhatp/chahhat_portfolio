import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { TITLE_LIMIT, titleCount } from "./posterFile";

const copy = content.posterStudio.tool;

interface TitleFieldProps {
  title: string;
  onPreview: (title: string) => void;
  onCommit: () => void;
}

/** Poster title, capped at 22 characters, with a counter that turns red at the limit. */
export function TitleField({ title, onPreview, onCommit }: TitleFieldProps) {
  const inputId = useId();
  const countId = useId();
  const { used, atLimit } = titleCount(title);

  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>{copy.title}</Label>
      <Input
        id={inputId}
        value={title}
        maxLength={TITLE_LIMIT}
        aria-describedby={countId}
        className="min-h-11 bg-card"
        onChange={(event) => onPreview(event.target.value)}
        onBlur={onCommit}
      />
      <p
        id={countId}
        className={cn("text-xs", atLimit ? "text-destructive" : "text-muted-foreground")}
      >
        {used}/{TITLE_LIMIT} {copy.characters}
        {atLimit && ` · ${copy.limitReached}`}
      </p>
    </div>
  );
}
