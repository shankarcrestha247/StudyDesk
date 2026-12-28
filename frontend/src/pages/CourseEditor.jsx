import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import { createCourse, getCourse, updateCourse } from "../api/courses";

const EMPTY = { title: "", description: "", level: "Beginner" };

export default function CourseEditor() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(editing);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editing) return;
    getCourse(id).then(({ course }) => setForm({ title: course.title, description: course.description ?? "", level: course.level }))
      .catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, [id, editing]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = editing ? await updateCourse(id, form) : await createCourse(form);
      navigate(`/courses/${editing ? id : result.course.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">{editing ? "Edit course" : "Create a course"}</h1>
      <p className="mt-2 text-slate-600">Add the course details, then organize its lessons.</p>
      <Card className="mt-8 sm:p-8">
        <Alert>{error}</Alert>
        {loading ? <p className="text-slate-600">Loading course...</p> : (
          <form onSubmit={submit} className="flex flex-col gap-5">
            <Input id="course-title" label="Course title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required maxLength={150} />
            <Textarea id="course-description" label="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} rows={4} maxLength={500} />
            <div>
              <label htmlFor="course-level" className="mb-1.5 block text-sm font-bold text-slate-800">Level</label>
              <select
                id="course-level"
                value={form.level}
                onChange={(event) => setForm({ ...form, level: event.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="flex gap-3">
              <Button type="submit" disabled={busy}>{busy ? "Saving..." : editing ? "Save course" : "Create course"}</Button>
              <Button type="button" variant="outline" onClick={() => navigate(editing ? `/courses/${id}` : "/learnings")}>Cancel</Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}
