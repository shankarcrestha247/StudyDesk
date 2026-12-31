const styles = {
  error: "border-red-200 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300",
  success: "border-green-200 bg-green-50 text-green-800 dark:border-green-500/30 dark:bg-green-500/15 dark:text-green-300",
  info: "border-info/30 bg-brand-50 text-slate-800 dark:border-brand-500/30 dark:bg-brand-500/15 dark:text-brand-200",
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
