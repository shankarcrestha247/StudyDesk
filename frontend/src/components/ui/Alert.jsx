const styles = {
  error: "border-red-200 bg-red-50 text-red-800",
  success: "border-green-200 bg-green-50 text-green-800",
  info: "border-brand-200 bg-brand-50 text-brand-900",
};

// Shows nothing when there is no message.
export default function Alert({ type = "error", children }) {
  if (!children) return null;
  return (
    <div role="alert" className={`rounded-xl border px-4 py-3 text-sm ${styles[type]}`}>
      {children}
    </div>
  );
}