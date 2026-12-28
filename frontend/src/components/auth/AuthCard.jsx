import Card from "../ui/Card";

// Shared form card for the Login and Register pages.
export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <section>
      <div className="grid place-items-center px-4 py-10 sm:py-16">
        <Card className="w-full max-w-md sm:p-8">
          <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>
          {subtitle && <p className="mt-1.5 text-slate-600">{subtitle}</p>}
          <div className="mt-6">{children}</div>
          {footer && <p className="mt-6 text-center text-sm text-slate-600">{footer}</p>}
        </Card>
      </div>
    </section>
  );
}
