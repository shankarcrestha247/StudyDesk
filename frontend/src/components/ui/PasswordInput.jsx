import { useState } from "react";

export default function PasswordInput({ id, label, error, hint, ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-slate-800">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={!!error}
          className={`w-full rounded-xl border bg-white py-2.5 pl-3.5 pr-16 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
            error
              ? "border-red-500 focus:ring-red-200"
              : "border-slate-200 focus:border-brand-600 focus:ring-brand-600"
          }`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-sm font-bold text-brand-700 hover:bg-brand-50"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {hint && !error && <p className="mt-1.5 text-sm text-slate-500">{hint}</p>}
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}
