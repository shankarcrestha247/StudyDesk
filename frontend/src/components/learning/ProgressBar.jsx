//  progress bar. percent 0 to 100.
export default function ProgressBar({ percent, label, showPercent = true }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm font-bold text-slate-700">
        <span>{label}</span>
        {showPercent && <span>{percent}%</span>}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2 h-3 w-full overflow-hidden rounded-full bg-brand-100"
      >
        <div
          className="h-full rounded-full bg-brand-600 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}