import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

function Icon({ children }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const features = [
  {
    title: "Learning, simplified",
    text: "Break down complex topics into easy-to-follow explanations.",
    icon: (
      <Icon>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M8 12l3 3 5-6" />
      </Icon>
    ),
  },
  {
    title: "Stay focused",
    text: "Use focused Pomodoro sessions and connect them to your study tasks.",
    icon: (
      <Icon>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M9 2h6" />
      </Icon>
    ),
  },
  {
    title: "Notes and announcements",
    text: "Keep class notes and teacher updates close to your study plan.",
    icon: (
      <Icon>
        <path d="M5 4h11l3 3v13H5z" />
        <path d="M9 11h6M9 15h6" />
      </Icon>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-6 py-16 sm:py-20">
      <Container>
        <h2 className="mb-8 max-w-md text-3xl font-extrabold text-slate-900">
          Everything for your study day, in one place
        </h2>
        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Container>
    </section>
  );
}
