import { Outlet } from "react-router";
import { RecruiterModeProvider } from "@/site/recruiter/RecruiterMode";

/** Wraps every page: recruiter mode has to survive moving between pages. */
export default function RootLayout() {
  return (
    <RecruiterModeProvider>
      <Outlet />
    </RecruiterModeProvider>
  );
}
