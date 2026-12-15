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
import { SectionHeading } from "./SectionHeading";

const copy = content.rootine.decisions;

/** Four small decisions, then the usability test table (placeholders until tested). */
export function DecisionsSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {copy.items.map((item) => (
          <li key={item.title} className="glass rounded-2xl p-5">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ul>

      <div className="glass mt-5 overflow-x-auto rounded-2xl">
        <Table className="min-w-[560px]">
          <TableCaption className="sr-only">{copy.table.caption}</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {copy.table.headers.map((header) => (
                <TableHead key={header} className="px-4 font-semibold text-foreground">
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {copy.table.rows.map(([task, done, change]) => (
              <TableRow key={task} className="hover:bg-muted">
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
