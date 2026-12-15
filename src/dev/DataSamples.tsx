import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sample } from "@/dev/Sample";
import { samples } from "@/dev/samples";

/** Tabs and Table. */
export function DataSamples() {
  const { tabs, table } = samples;

  return (
    <>
      <Sample title={tabs.title}>
        <Tabs defaultValue={tabs.items[0].value}>
          <TabsList>
            {tabs.items.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.items.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="pt-2 text-sm">
              {tab.body}
            </TabsContent>
          ))}
        </Tabs>
      </Sample>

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
    </>
  );
}
