import { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { getStudents, setStudentStatus } from "../api/students";
import { formatDateTime } from "../utils/formatDate";

function StatCard({ label, value }) {
  return (
    <Card>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-extrabold text-slate-900">{value}</p>
    </Card>
  );
}

// Admin only: see every student, controls account.
export default function Students() {
  const [students, setStudents] = useState([]);
  const [summary, setSummary] = useState({ total: 0, active: 0, disabled: 0, total_topics: 0 });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        getStudents(search.trim())
          .then((data) => {
            setStudents(data.students);
            setSummary(data.summary);
            setError("");
          })
          .catch((err) => setError(err.message))
          .finally(() => setLoading(false));
      },
      search ? 300 : 0,
    );
    return () => clearTimeout(timer);
  }, [search]);

  // UPDATE: disable or enable
  async function handleToggle(student) {
    const enable = !student.is_active;
    const question = enable
      ? `Enable ${student.name}'s account?`
      : `Disable ${student.name}'s account? They will be logged out and cannot log in until you enable it again.`;
    if (!window.confirm(question)) return;

    setError("");
    setBusyId(student.id);
    try {
      const data = await setStudentStatus(student.id, enable);
      setStudents((current) => current.map((s) => (s.id === student.id ? data.student : s)));
      setSummary((current) => ({
        ...current,
        active: current.active + (enable ? 1 : -1),
        disabled: current.disabled + (enable ? -1 : 1),
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Students</h1>
      <p className="mt-2 text-slate-600">
        See everyone who has signed up. You can disable or enable an account, but you cannot delete
        one.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <StatCard label="Total students" value={summary.total} />
        <StatCard label="Active" value={summary.active} />
        <StatCard label="Disabled" value={summary.disabled} />
      </div>

      <div className="mt-8 max-w-md">
        <Input
          id="student-search"
          label="Search students"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-col gap-5">
        <Alert>{error}</Alert>
        {loading && <p className="text-slate-600">Loading students...</p>}
        {!loading && !error && students.length === 0 && (
          <Card className="text-center text-slate-600">
            {search ? "No students match your search." : "No students have signed up yet."}
          </Card>
        )}
      </div>

      {students.length > 0 && (
        <Card className="mt-2 p-0">
          <ul className="divide-y divide-slate-100">
            {students.map((student) => (
              <li
                key={student.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <Avatar user={student} size="md" />
                  <div className="min-w-0">
                    <p className="truncate font-bold text-slate-900">{student.name}</p>
                    <p className="truncate text-sm text-slate-500">{student.email}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Joined {formatDateTime(student.created_at)} &middot; {student.completed_topics}{" "}
                      of {summary.total_topics} topics completed
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:shrink-0">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      student.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {student.is_active ? "Active" : "Disabled"}
                  </span>
                  <Button
                    size="sm"
                    variant={student.is_active ? "danger" : "outline"}
                    disabled={busyId === student.id}
                    onClick={() => handleToggle(student)}
                    aria-label={`${student.is_active ? "Disable" : "Enable"} ${student.name}`}
                  >
                    {student.is_active ? "Disable" : "Enable"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}