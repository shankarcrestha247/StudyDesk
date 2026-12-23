import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { formatDateTime } from "../utils/formatDate";

export default function Dashboard() {
  const { user } = useAuth();

  const roleStyle =
    user.role === "admin" ? "bg-navy text-white" : "bg-brand-100 text-brand-800";

  // Students are asked to add a photo. optional for admins.
  const needsPhoto = user.role === "student" && !user.avatar_url;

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
    <div>
      <div className="flex items-center gap-4">
        <Avatar user={user} size="md" />
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Dashboard</p>
          <h1 className="break-words text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Welcome, {user.name}
          </h1>
        </div>
      </div>
      <p className="mt-3 text-slate-600">
        {user.role === "admin"
          ? "You are signed in as an administrator."
          : "You are signed in as a student."}
      </p>

      {needsPhoto && (
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-bold text-slate-900">Add your profile photo</p>
            <p className="mt-1 text-slate-600">
              Help your teachers and classmates recognise you. It takes a few seconds.
            </p>
          </div>
          <Button as={Link} to="/profile" className="shrink-0">
            Add photo
          </Button>
        </div>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {details.map((item) => (
          <Card key={item.label}>
            <p className="text-sm font-semibold text-slate-500">{item.label}</p>
            <div className="mt-1 break-words text-xl font-bold text-slate-900">{item.value}</div>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Alert type="info">Check the Announcements page for the latest news from your teachers.</Alert>
      </div>
    </div>
  );
}