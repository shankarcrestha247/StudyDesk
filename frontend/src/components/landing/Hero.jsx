import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import DeskScene from "../illustrations/DeskScene";

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Hero() {
  // If you save a photo as public/hero.jpg it is shown. If not, the drawn desk is used.
  const [hasPhoto, setHasPhoto] = useState(false);

  return (
    <section className="overflow-hidden py-10 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] xl:gap-20">
        <div>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-navy sm:text-6xl xl:text-7xl 2xl:text-8xl">
            Your semester, fully{" "}
            <mark className="bg-transparent bg-[linear-gradient(transparent_62%,#f2c230_62%)] px-1 text-inherit">
              in motion.
            </mark>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-600 xl:text-xl">
            Read short, clear topics at your own pace, tick them off, and watch your progress grow.
            Updates from your admins are easy to find in one place.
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
          {/* a strip of tape holding the picture */}
          <div className="absolute -top-3 left-1/2 z-10 h-6 w-28 -translate-x-1/2 -rotate-2 bg-gold/80" aria-hidden="true" />

          <div className="relative rotate-1 rounded-3xl border-2 border-navy bg-white p-3 shadow-[8px_8px_0_0_#1f1d5c]">
            <div className="relative overflow-hidden rounded-2xl bg-brand-50">
              <img
                src="/hero.jpg"
                alt=""
                onLoad={() => setHasPhoto(true)}
                className={hasPhoto ? "aspect-[4/3] w-full object-cover" : "hidden"}
              />
              {hasPhoto ? (
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(31,29,92,0.92),transparent)] p-5 text-white">
                  <p className="text-xs font-bold tracking-widest text-gold">PLAN · FOCUS · PROGRESS</p>
                  <p className="mt-1 max-w-xs font-display text-2xl font-extrabold leading-snug">
                    Everything you need, right when you need it.
                  </p>
                </div>
              ) : (
                <DeskScene className="w-full" />
              )}
            </div>
          </div>

          {/* a little preview of the real progress bar */}
          <div className="absolute -bottom-6 left-2 w-60 -rotate-3 rounded-2xl border-2 border-navy bg-white p-4 shadow-[4px_4px_0_0_#1f1d5c] sm:-left-4 sm:w-64">
            <p className="text-sm font-bold text-navy">HTML Basics</p>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-brand-100">
              <div className="h-full w-[63%] rounded-full bg-brand-600" />
            </div>
            <p className="mt-2 text-xs font-semibold text-slate-600">5 of 8 topics completed</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
