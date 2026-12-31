import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer({ appPage = false, sidebarCollapsed = false }) {
  return (
    <footer className={`border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${appPage ? sidebarCollapsed ? "md:ml-24" : "md:ml-[250px]" : ""}`}>
      <Container className="flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-slate-600 dark:text-slate-400">
        <span>© {new Date().getFullYear()} StudyDesk</span>
        <Link to="/terms" className="font-semibold text-brand-700 hover:underline">
          Terms and Conditions
        </Link>
      </Container>
    </footer>
  );
}
