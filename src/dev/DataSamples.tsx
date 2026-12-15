import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Sample } from "@/dev/Sample";
import { samples } from "@/dev/samples";

/** Table. */
export function DataSamples() {
  const { table } = samples;

  return (
    <Sample title={table.title}>
      <Table>
        <TableCaption>{table.caption}</TableCaption>
        <TableHeader>
          <TableRow>
            {table.head.map((heading) => (
              <TableHead key={heading}>{heading}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {table.rows.map((row) => (
            <TableRow key={row[0]}>
              {row.map((cell, index) => (
                <TableCell key={`${row[0]}-${index}`}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Sample>
  );
}
