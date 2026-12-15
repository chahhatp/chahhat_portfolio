import { Outlet, ScrollRestoration } from "react-router";
import { RecruiterModeProvider } from "@/site/recruiter/RecruiterMode";

/**
 * Wraps every page: recruiter mode has to survive moving between pages.
 * ScrollRestoration opens new pages at the top, scrolls to `#hash` targets
 * (e.g. "← All work" → /#work) and puts Back where it was.
 */
export default function RootLayout() {
  return (
    <RecruiterModeProvider>
      <Outlet />
      <ScrollRestoration />
    </RecruiterModeProvider>
  );
}
