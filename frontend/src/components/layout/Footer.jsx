import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="flex items-center justify-between py-5 text-sm text-slate-600">
        <span>© {new Date().getFullYear()} StudyDesk</span>
        <Link to="/terms" className="font-semibold text-brand-700 hover:underline">
          Terms and Conditions
        </Link>
      </Container>
    </footer>
  );
}