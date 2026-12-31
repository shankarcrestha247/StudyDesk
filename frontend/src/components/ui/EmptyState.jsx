import Card from "./Card";

// Shown when a list has nothing in it yet.
export default function EmptyState({ title, text, action }) {
  return (
    <Card className="flex flex-col items-center py-12 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" />
          <path d="M4 5.5v13M8 7h8M8 11h8" />
        </svg>
      </span>
      <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
      <p className="mt-1 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </Card>
  );
}
