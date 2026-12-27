export default function Card({ className = "", children }) {
  return (
    <div
      className={`rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_3px_0_0_rgba(31,29,92,0.07)] ${className}`}
    >
      {children}
    </div>
  );
}