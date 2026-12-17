import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M10 8.5l5.5 3.5-5.5 3.5z" fill="currentColor" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Your semester, fully in motion.
          </h1>
          <p className="mt-4 max-w-md text-lg text-slate-600">
            Bring classes, assignments and your campus rhythm together. Plan
            boldly, stay on track and make progress visible.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/register" size="lg">
              Start Learning <ArrowIcon />
            </Button>
            <Button as="a" href="#features" variant="outline" size="lg">
              <PlayIcon /> See how it works
            </Button>
          </div>
        </div>

        {/* Save your photo as public/hero.jpg */}
        <div className="relative flex min-h-[320px] items-end overflow-hidden rounded-xl border border-slate-200 bg-brand-700 sm:min-h-[400px]">
          <img
            src="/hero.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,23,42,0.82),rgba(15,23,42,0.15)_60%,transparent)]" />
          <div className="relative z-10 p-6 text-white">
            <p className="text-xs font-bold tracking-widest text-white">PLAN · FOCUS · PROGRESS</p>
            <h2 className="mt-1 max-w-xs text-2xl font-extrabold leading-snug">
              Everything you need, right when you need it.
            </h2>
          </div>
        </div>
      </Container>
    </section>
  );
}
