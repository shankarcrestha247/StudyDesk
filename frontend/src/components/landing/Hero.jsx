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
    <section className="py-10 sm:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-800">
            <span className="h-2 w-2 rounded-full bg-brand-600" />
            Built for better study days
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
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
        <div className="relative flex min-h-[320px] items-end overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#5b3df5,#1f1d5c)] shadow-2xl sm:min-h-[400px]">
          <img
            src="/hero.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(20,19,63,0.9),rgba(20,19,63,0)_60%)]" />
          <div className="relative z-10 p-6 text-white">
            <p className="text-xs font-bold tracking-widest text-gold">PLAN · FOCUS · PROGRESS</p>
            <h2 className="mt-1 max-w-xs text-2xl font-extrabold leading-snug">
              Everything you need, right when you need it.
            </h2>
          </div>
          <span className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-gold" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}