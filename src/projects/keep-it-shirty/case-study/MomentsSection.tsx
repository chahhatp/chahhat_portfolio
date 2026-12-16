import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { content } from "@/content";
import { Shirt, type ShirtLook } from "../Shirt";
import { SectionHeading } from "./SectionHeading";
import { EYEBROW } from "./styles";

const copy = content.shirty.moments;
type MomentId = (typeof copy.items)[number]["id"];

/** How the same heart-pink shirt is drawn for each moment. */
const LOOKS: Record<MomentId, ShirtLook> = {
  monday: { colour: "heartPink" },
  chai: { colour: "heartPink", buttonOpen: true },
  checkout: { colour: "heartPink", tote: true },
  night: { colour: "heartPink", collarUp: true, buttonOpen: true },
};

/** "Pick a moment": shadcn Tabs; the same shirt restyles for each one. */
export function MomentsSection() {
  return (
    <section aria-labelledby="moments-title">
      <SectionHeading id="moments-title" eyebrow={copy.eyebrow} title={copy.title} />
      <Tabs defaultValue={copy.items[0].id} className="gap-[21px]">
        <TabsList className="h-auto flex-wrap justify-start gap-[13px] bg-transparent p-0">
          {copy.items.map((moment) => (
            <TabsTrigger
              key={moment.id}
              value={moment.id}
              className="min-h-11 flex-none rounded-full border-2 border-foreground bg-card px-[21px] font-semibold data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:shadow-[3px_3px_0_var(--heart)]"
            >
              {moment.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {copy.items.map((moment) => (
          <TabsContent
            key={moment.id}
            value={moment.id}
            className="grid items-center gap-[34px] rounded-[34px] bg-forest p-[21px] md:grid-cols-[1fr_3fr] md:p-[55px]"
          >
            <Shirt {...LOOKS[moment.id]} className="mx-auto max-w-[220px]" />
            <div className="rounded-[21px] bg-cream p-[21px] text-forest md:p-[34px]">
              <p className={EYEBROW}>{moment.when}</p>
              <h3 className="mt-[8px] font-heading text-[26px] leading-tight font-black md:text-[42px]">
                {moment.name}
              </h3>
              <p className="mt-[8px] text-lg">{moment.body}</p>
              <p className="mt-[13px] text-sm text-muted-foreground">{copy.sameShirt}</p>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
