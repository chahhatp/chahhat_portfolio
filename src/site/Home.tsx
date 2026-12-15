import { content } from "@/content";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-pixel text-5xl font-bold">{content.name}</h1>
      <p className="mt-4">{content.tagline}</p>
    </main>
  );
}
