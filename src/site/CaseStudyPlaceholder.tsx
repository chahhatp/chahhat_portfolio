import { content } from "@/content";

type CaseStudyPlaceholderProps = {
  slug: string;
};

export default function CaseStudyPlaceholder({ slug }: CaseStudyPlaceholderProps) {
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) {
    throw new Error(`No project in content.ts with slug "${slug}"`);
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-pixel text-4xl font-bold">{project.title}</h1>
    </main>
  );
}
