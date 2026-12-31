// One numbered step in the learning overview.
export default function FeatureCard({ number, title, text }) {
  return (
    <article className="flex flex-col">
      <p className="font-display text-6xl font-extrabold leading-none text-brand-300 dark:text-brand-300">{number}</p>
      <h3 className="mt-3 text-2xl font-bold text-navy dark:text-slate-100">{title}</h3>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{text}</p>
    </article>
  );
}
