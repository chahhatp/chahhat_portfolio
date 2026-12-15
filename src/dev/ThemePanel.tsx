import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { DataSamples } from "@/dev/DataSamples";
import { FormSamples } from "@/dev/FormSamples";
import { Sample } from "@/dev/Sample";
import { samples, type ThemeSample } from "@/dev/samples";

/**
 * Every component in one theme. The panel is a size container, so the grid
 * reacts to the frame width (phone or desktop), not to the browser window.
 */
export function ThemePanel({ theme }: { theme: ThemeSample }) {
  const { buttons, badges, card } = samples;

  return (
    <section
      aria-label={theme.name}
      className={cn(theme.className, "@container border border-border p-5")}
    >
      <h3 className="mb-5 font-heading text-2xl font-bold">{theme.name}</h3>
      <div className="grid gap-8 @2xl:grid-cols-2">
        <Sample title={buttons.title}>
          <div className="flex flex-wrap gap-3">
            <Button className="min-h-11">{buttons.default}</Button>
            <Button variant="pixel">{buttons.pixel}</Button>
            <Button variant="glass">{buttons.glass}</Button>
            <Button variant="outline" className="min-h-11">
              {buttons.outline}
            </Button>
          </div>
        </Sample>

        <Sample title={badges.title}>
          <div className="flex flex-wrap gap-2">
            <Badge>{badges.default}</Badge>
            <Badge variant="chip">{badges.chip}</Badge>
            <Badge variant="chip">{badges.second}</Badge>
          </div>
        </Sample>

        <Card className="backdrop-blur-[21px]">
          <CardHeader>
            <CardTitle className="font-heading text-xl">{card.title}</CardTitle>
            <CardDescription>{card.description}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">{card.body}</CardContent>
        </Card>

        <FormSamples />
        <DataSamples />
      </div>
    </section>
  );
}
