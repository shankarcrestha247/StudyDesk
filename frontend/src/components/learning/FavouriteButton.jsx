//heart button.
export default function FavouriteButton({ active, onToggle, disabled }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-pressed={active}
      aria-label={active ? "Remove from favourites" : "Add to favourites"}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-300 ${
        active
          ? "border-red-200 bg-red-50 text-red-600"
          : "border-slate-200 bg-white text-slate-400 hover:text-red-500"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0112 6.5 5.5 5.5 0 0121.5 12c-2.5 4.4-9.5 9-9.5 9z" />
      </svg>
    </button>
  );
}