import type { RouteObject } from "react-router";
import { content } from "@/content";
import CaseStudyPlaceholder from "@/site/CaseStudyPlaceholder";
import Home from "@/site/Home";
import NotFound from "@/site/NotFound";

export const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  ...content.projects.map((project) => ({
    path: project.route,
    element: <CaseStudyPlaceholder slug={project.slug} />,
  })),
  { path: "*", element: <NotFound /> },
];
