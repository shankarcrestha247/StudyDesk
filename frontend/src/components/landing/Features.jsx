import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const steps = [
  {
    number: "01",
    title: "Pick a topic",
    text: "Every topic is short and written in plain words, so you always know what you will learn.",
  },
  {
    number: "02",
    title: "Read it, tick it off",
    text: "Read at your own speed. When you are done, mark the topic as complete.",
  },
  {
    number: "03",
    title: "Watch your progress grow",
    text: "Your progress bar shows exactly how much of the path you have finished.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-6 border-y border-navy/10 bg-white/70 py-16 sm:py-20">
      <Container>
        <h2 className="max-w-2xl text-4xl font-extrabold text-navy sm:text-5xl">
          Three simple steps, every day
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
