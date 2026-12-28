import Container from "../layout/Container";

function Tick({ light }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`mt-0.5 shrink-0 ${light ? "text-gold" : "text-brand-600"}`}>
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

const users = [
  "Read topics in simple, easy words",
  "Track how much you have completed",
  "Save topics you want to find again",
  "Open the notes your admin shares",
  "Read announcements in one place",
];
const admins = [
  "Write and edit learning topics",
  "Add a cover image and PDF to a topic",
  "Post announcements for everyone",
  "See every user and their progress",
  "Disable or enable user accounts",
];

export default function Roles() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <h2 className="max-w-2xl text-4xl font-extrabold text-navy sm:text-5xl">
          One place, two kinds of people
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="rounded-3xl border border-navy/10 bg-white p-8 shadow-[0_3px_0_0_rgba(31,29,92,0.07)]">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-700">For users</p>
            <h3 className="mt-2 font-display text-3xl font-extrabold text-navy">Learn without the clutter</h3>
            <ul className="mt-6 space-y-3 text-lg text-slate-700">
              {users.map((item) => (
                <li key={item} className="flex gap-3">
                  <Tick />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-navy p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">For admins</p>
            <h3 className="mt-2 font-display text-3xl font-extrabold">Teach and keep things in order</h3>
            <ul className="mt-6 space-y-3 text-lg text-white/85">
              {admins.map((item) => (
                <li key={item} className="flex gap-3">
                  <Tick light />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
