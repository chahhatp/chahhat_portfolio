import { content } from "@/content";
import { SkyCanvas } from "@/site/sky/SkyCanvas";

export default function Home() {
  return (
    <>
      <SkyCanvas />
      {/* TODO: remove min-h once the real sections give the page its height. */}
      <main className="mx-auto min-h-[400vh] max-w-3xl px-5 py-16">
        <h1 className="font-pixel text-5xl font-bold">{content.name}</h1>
        <p className="mt-4">{content.tagline}</p>
      </main>
    </>
  );
}
