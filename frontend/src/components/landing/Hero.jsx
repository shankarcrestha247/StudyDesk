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

export default function Hero() {
  return (
    <section className="overflow-hidden py-10 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] xl:gap-20">
        <div>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-navy dark:text-slate-100 sm:text-6xl xl:text-7xl 2xl:text-8xl">
            Learn simple. Understand more.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-400 xl:text-xl">
            Explore clear courses.
            Track your progress, and build your understanding step by step.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button as={Link} to="/register" size="lg">
              Start Learning <ArrowIcon />
            </Button>
            <Button as="a" href="#features" variant="outline" size="lg">
              See how it works
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <img
            src="/study-desk-hero.png"
            alt="A study desk illustration with a laptop, books, a plant, and an HTML Basics progress card"
            className="w-full"
          />
        </div>
      </Container>
    </section>
  );
}
