import { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ProgressBar from "../components/learning/ProgressBar";
import FavouriteButton from "../components/learning/FavouriteButton";
import { useAuth } from "../hooks/useAuth";
import { deleteCourse, enrollCourse, favouriteCourse, getCourse, unfavouriteCourse } from "../api/courses";
import EmptyState from "../components/ui/EmptyState";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setCourseTitle } = useOutletContext();
  const isAdmin = user.role === "admin";
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getCourse(id).then((data) => setCourse(data.course)).catch((err) => setError(err.message));
  }, [id]);

  useEffect(() => {
    if (course?.title) setCourseTitle(course.title);
    return () => setCourseTitle("");
  }, [course?.title, setCourseTitle]);

  async function handleEnroll() {
    setBusy(true);
    setError("");
    try {
      await enrollCourse(id);
      setCourse({ ...course, enrolled: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleFavourite() {
    setError("");
    try {
      if (course.favourite) await unfavouriteCourse(id);
      else await favouriteCourse(id);
      setCourse({ ...course, favourite: !course.favourite });
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${course.title}" and all its lessons?`)) return;
    try {
      await deleteCourse(id);
      navigate("/learnings");
    } catch (err) {
      setError(err.message);
    }
  }

  if (!course) return <><Alert>{error}</Alert>{!error && <p className="text-slate-600">Loading course...</p>}</>;

  return (
    <div>
      <Link to="/courses" className="text-sm font-semibold text-brand-700 hover:underline">&larr; Back to all courses</Link>
      <Card className="mt-4 rounded-xl border-slate-200 p-5 shadow-sm sm:p-8">
        <Alert>{error}</Alert>
        <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">{course.level}</span>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="break-words text-3xl font-bold text-slate-900 [overflow-wrap:anywhere]">{course.title}</h1>
            <p className="mt-3 whitespace-pre-wrap break-words text-slate-600 [overflow-wrap:anywhere]">{course.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {!isAdmin && <FavouriteButton active={course.favourite} onToggle={handleFavourite} />}
            {isAdmin ? <>
              <Button as={Link} to={`/courses/${id}/edit`} variant="outline">Edit course</Button>
              <Button as={Link} to={`/learnings/new?courseId=${id}`}>Add lesson</Button>
              <Button variant="danger" onClick={handleDelete}>Delete</Button>
            </> : !course.enrolled ? <Button onClick={handleEnroll} disabled={busy}>{busy ? "Enrolling..." : "Enroll in course"}</Button> : null}
          </div>
        </div>
        {course.enrolled && !isAdmin && <div className="mt-6"><ProgressBar label={`${course.completed_lessons} of ${course.lesson_count} lessons complete`} percent={course.percent} /></div>}
      </Card>

      <div className="mt-8 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-extrabold text-slate-900">Lessons</h2>
        <span className="text-sm text-slate-500">{course.lesson_count} total</span>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {course.lessons.length === 0 && <EmptyState
          title="No lessons yet"
          text="Lessons will appear here once they are added. Check back later to continue your learning journey."
          action={<Button as={Link} to="/courses" variant="outline">Browse other courses</Button>}
        />}
        {course.lessons.map((lesson, index) => {
          const lessonBody = <>
            <div className="flex min-w-0 items-start gap-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-extrabold text-brand-700">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0 flex-1">
                <h3 className="break-words font-bold text-slate-900 [overflow-wrap:anywhere]">{lesson.title}</h3>
                <p className="mt-1 line-clamp-2 break-words text-sm text-slate-600 [overflow-wrap:anywhere]">{lesson.summary}</p>
              </div>
              {course.enrolled && lesson.completed && <span className="shrink-0 text-xs font-bold text-green-700">Complete</span>}
            </div>
          </>;
          return course.enrolled || isAdmin ? (
            <Link key={lesson.id} to={`/learnings/${lesson.id}`} className="rounded-2xl border border-navy/10 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:bg-brand-50/40">{lessonBody}</Link>
          ) : (
            <Card key={lesson.id} className="p-4">{lessonBody}</Card>
          );
        })}
      </div>
    </div>
  );
}
