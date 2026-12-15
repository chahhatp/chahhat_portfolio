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

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      ...content.projects.map((project) => ({
        path: project.route,
        element:
          project.group === "work" ? (
            <OfficeCaseStudy slug={project.slug} />
          ) : (
            <CaseStudyPlaceholder slug={project.slug} />
          ),
      })),
      ...devRoutes,
      { path: "*", element: <NotFound /> },
    ],
  },
];
