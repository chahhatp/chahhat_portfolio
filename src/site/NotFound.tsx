import { Link } from "react-router";
import { content } from "@/content";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-pixel text-4xl font-bold">{content.notFound.title}</h1>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">
        {content.notFound.homeLink}
      </Link>
    </main>
  );
}
