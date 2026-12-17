import Card from "../ui/Card";

export default function FeatureCard({ icon, title, text }) {
  return (
    <Card className="h-full p-6">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 leading-6 text-slate-600">{text}</p>
    </Card>
  );
}
