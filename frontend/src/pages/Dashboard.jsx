import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { formatDateTime } from "../utils/formatDate";

export default function Dashboard() {
  const { user } = useAuth();

  const roleStyle =
    user.role === "admin" ? "bg-navy text-white" : "bg-brand-100 text-brand-800";

  const details = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    {
      label: "Role",
      value: (
        <span className={`inline-block rounded-full px-3 py-0.5 text-base capitalize ${roleStyle}`}>
          {user.role}
        </span>
      ),
    },
    { label: "Account created", value: formatDateTime(user.created_at) },
  ];

  return (
    <Container className="py-8 sm:py-12">
      <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Dashboard</p>
      <h1 className="mt-1 text-4xl font-extrabold text-slate-900">Welcome, {user.name}</h1>
      <p className="mt-2 text-slate-600">
        {user.role === "admin"
          ? "You are signed in as an administrator."
          : "You are signed in as a student."}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {details.map((item) => (
          <Card key={item.label}>
          <p className="text-sm font-semibold text-slate-500">{item.label}</p>
            <div className="mt-1 break-words text-xl font-bold text-slate-900">{item.value}</div>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Alert type="info">
          Task planning and personal notes are not available yet. Use the sidebar to open your focus timer and teacher announcements.
        </Alert>
      </div>
    </Container>
  );
}
