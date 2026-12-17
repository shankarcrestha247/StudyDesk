export default function Textarea({ id, label, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-slate-800">
        {label}
      </label>

      <textarea
        id={id}
        rows={4}
        aria-invalid={!!error}
        className={`w-full rounded-xl border-2 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 ${
          error
            ? "border-red-500 focus:ring-red-200"
            : "border-slate-200 focus:border-brand-600 focus:ring-brand-200"
        }`}
        {...props}
      />
      
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}