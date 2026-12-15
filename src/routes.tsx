import type { RouteObject } from "react-router";
import { content } from "@/content";
import OfficeCaseStudy from "@/projects/office/OfficeCaseStudy";
import CaseStudyPlaceholder from "@/site/CaseStudyPlaceholder";
import Home from "@/site/Home";
import NotFound from "@/site/NotFound";
import RootLayout from "@/site/RootLayout";

// Dev-only pages. `import.meta.env.DEV` is false in production builds, so Vite
// drops this branch and the lazy chunk never ships to GitHub Pages.
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: "/dev/ui",
        lazy: async () => ({ Component: (await import("@/dev/UiGallery")).default }),
      },
    ]
  : [];

// Personal projects with their own fonts and code load on demand, so the home
// page bundle stays small.
const lazyProjects: Record<string, RouteObject["lazy"]> = {
  "poster-studio": async () => ({
    Component: (await import("@/projects/poster-studio/PosterStudioPage")).default,
  }),
  "plant-app": async () => ({
    Component: (await import("@/projects/rootine/PlantAppPage")).default,
  }),
};

function projectRoute(project: (typeof content.projects)[number]): RouteObject {
  const lazy = lazyProjects[project.slug];
  // Nothing to show while the chunk loads on a first visit; it's quick.
  if (lazy) return { path: project.route, lazy, HydrateFallback: () => null };
  return {
    path: project.route,
    element:
      project.group === "work" ? (
        <OfficeCaseStudy slug={project.slug} />
      ) : (
        <CaseStudyPlaceholder slug={project.slug} />
      ),
  };
}

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      ...content.projects.map(projectRoute),
      ...devRoutes,
      { path: "*", element: <NotFound /> },
    ],
  },
];
