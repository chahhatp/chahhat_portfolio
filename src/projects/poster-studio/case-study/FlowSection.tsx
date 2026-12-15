import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

const copy = content.posterStudio.flow;

/** Flow chips, three wireframe slots and the usability-test table. */
export function FlowSection() {
  const last = copy.steps.length - 1;
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ol aria-label={copy.label} className="flex flex-wrap items-center gap-2">
        {copy.steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <Badge
              variant="chip"
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm",
                i === last && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {step}
            </Badge>
            {i < last && <ArrowRight aria-hidden="true" className="size-4" />}
          </li>
        ))}
      </ol>

      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {copy.slots.map((slot) => (
          <li
            key={slot}
            className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-foreground bg-card text-sm text-muted-foreground"
          >
            {slot}
          </li>
        ))}
      </ul>

      <div className="mt-6 overflow-x-auto rounded-lg border border-foreground bg-card">
        <Table className="min-w-[560px]">
          <TableCaption className="sr-only">{copy.table.caption}</TableCaption>
          <TableHeader>
            <TableRow className="border-foreground bg-muted hover:bg-muted">
              {copy.table.headers.map((header) => (
                <TableHead key={header} className="px-4 text-foreground">
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {copy.table.rows.map(([task, done, change]) => (
              <TableRow key={task}>
                <TableCell className="px-4">{task}</TableCell>
                <TableCell className="px-4">{done}</TableCell>
                <TableCell className="px-4 whitespace-normal">{change}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
