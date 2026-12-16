import type { RouteObject } from "react-router";
import { content } from "@/content";
import Home from "@/site/Home";
import NotFound from "@/site/NotFound";
import RootLayout from "@/site/RootLayout";
import { RouteLoading } from "@/site/RouteLoading";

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

type Project = (typeof content.projects)[number];

// Every case study loads on demand, so the home page ships only its own code.
// The personal projects have pages of their own; the work projects share a template.
const lazyProjects: Record<string, RouteObject["lazy"]> = {
  "poster-studio": async () => ({
    Component: (await import("@/projects/poster-studio/PosterStudioPage")).default,
  }),
  "ecommerce-brand": async () => ({
    Component: (await import("@/projects/keep-it-shirty/KeepItShirtyPage")).default,
  }),
  "plant-app": async () => ({
    Component: (await import("@/projects/rootine/PlantAppPage")).default,
  }),
  "city-light": async () => ({
    Component: (await import("@/projects/city-light/CityLightPage")).default,
  }),
};

function templateRoute({ slug }: Project): RouteObject["lazy"] {
  return async () => {
    const Page = (await import("@/projects/office/OfficeCaseStudy")).default;
    return { Component: () => <Page slug={slug} /> };
  };
}

function projectRoute(project: Project): RouteObject {
  return {
    path: project.route,
    lazy: lazyProjects[project.slug] ?? templateRoute(project),
    // Shown on a first visit while the chunk loads; later navigations keep the old page up.
    HydrateFallback: RouteLoading,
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
