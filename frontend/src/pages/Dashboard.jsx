import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import ProgressBar from "../components/learning/ProgressBar";
import { useAuth } from "../hooks/useAuth";
import { getTopics } from "../api/topics";
import { formatDateTime } from "../utils/formatDate";

export default function Dashboard() {
  const { user } = useAuth();
  const isStudent = user.role === "student";
  const [progress, setProgress] = useState(null);

  // users can see learning path they have completed.
  useEffect(() => {
    if (!isStudent) return;
    getTopics()
      .then((data) => setProgress(data.progress))
      .catch(() => {});
  }, [isStudent]);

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
        {isStudent ? "You are signed in as a student." : "You are signed in as an administrator."}
      </p>

      {isStudent && progress && (
        <Card className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Your learning progress</h2>
          <ProgressBar
            label={
              progress.total === 0
                ? "No topics yet"
                : `${progress.completed} of ${progress.total} topics completed`
            }
            percent={progress.percent}
          />
          {progress.total > 0 && (
            <Button as={Link} to="/learnings" className="mt-5">
              {progress.completed === 0 ? "Start learning" : "Continue learning"}
            </Button>
          )}
        </Card>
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