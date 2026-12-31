import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const steps = [
  {
    number: "01",
    title: "Choose what you want to learn",
    text: "Explore bite-sized lessons written in clear, simple language.",
  },
  {
    number: "02",
    title: "Learn at your own pace",
    text: "Take your time with each lesson and pick up where you left off.",
  },
  {
    number: "03",
    title: "Build your understanding",
    text: "Track your progress as you complete lessons and grow your knowledge step by step.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-6 border-y border-navy/10 bg-white/70 py-16 dark:border-slate-800 dark:bg-slate-900/60 sm:py-20">
      <Container>
        <h2 className="max-w-2xl text-4xl font-extrabold text-navy dark:text-slate-100 sm:text-5xl">
          Simple learning, made for everyone
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 lg:gap-14">
          {steps.map((step) => (
            <FeatureCard key={step.number} {...step} />
          ))}
        </div>
      </Container>
    </section>
  );
}
