export default function Textarea({ id, label, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-slate-800 dark:text-slate-200">
        {label}
      </label>

      <textarea
        id={id}
        rows={4}
        aria-invalid={!!error}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-1 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-offset-slate-900 ${
          error
            ? "border-red-500 focus:ring-red-200"
            : "border-slate-200 focus:border-brand-600 focus:ring-brand-600 dark:border-slate-700 dark:focus:border-brand-400"
        }`}
        {...props}
      />
       
      {error && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
