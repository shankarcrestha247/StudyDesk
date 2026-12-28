import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import ProgressBar from "../components/learning/ProgressBar";
import FavouriteButton from "../components/learning/FavouriteButton";
import { useAuth } from "../hooks/useAuth";
import { enrollCourse, favouriteCourse, getCourses, unfavouriteCourse } from "../api/courses";

export default function Learning({ enrolledOnly = false }) {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const visibleCourses = enrolledOnly && !isAdmin ? courses.filter((course) => course.enrolled) : courses;

  useEffect(() => {
    getCourses()
      .then((data) => setCourses(data.courses))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleEnroll(course) {
    setBusyId(course.id);
    setError("");
    try {
      await enrollCourse(course.id);
      setCourses((current) => current.map((item) => item.id === course.id ? { ...item, enrolled: true } : item));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleFavourite(course) {
    setError("");
    try {
      if (course.favourite) await unfavouriteCourse(course.id);
      else await favouriteCourse(course.id);
      setCourses((current) => current.map((item) => item.id === course.id ? { ...item, favourite: !item.favourite } : item));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{enrolledOnly ? "My Learning" : "Courses"}</h1>
          <p className="mt-2 text-slate-600">
            {enrolledOnly
              ? "Your enrolled courses and learning progress."
              : isAdmin
                ? "Create courses and organize their lessons."
                : "Browse courses, save favourites, and enroll to start learning."}
          </p>
        </div>
        {isAdmin && <Button as={Link} to="/courses/new">Create course</Button>}
      </div>

      <div className="mt-6"><Alert>{error}</Alert></div>
      {loading && <p className="mt-6 text-slate-600">Loading courses...</p>}
      {!loading && !error && visibleCourses.length === 0 && (
        <div className="mt-8">
          <EmptyState
            title={enrolledOnly ? "No enrolled courses yet" : "No courses yet"}
            text={enrolledOnly ? "Browse the course catalog and enroll to see your learning here." : isAdmin ? "Create a course, then add lessons to it." : "No courses have been published yet."}
            action={enrolledOnly ? <Button as={Link} to="/courses">Browse courses</Button> : undefined}
          />
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleCourses.map((course) => (
          <Card key={course.id} className="flex min-w-0 flex-col">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="text-xs font-bold uppercase tracking-wide text-brand-700">{course.level}</span>
                <h2 className="mt-2 break-words text-xl font-extrabold text-slate-900 [overflow-wrap:anywhere]">{course.title}</h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {!isAdmin && <FavouriteButton active={course.favourite} onToggle={() => handleFavourite(course)} />}
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">{course.lesson_count} lessons</span>
              </div>
            </div>
            <p className="mt-3 flex-1 whitespace-pre-wrap break-words text-slate-600 [overflow-wrap:anywhere]">{course.description || "Lessons and progress in one place."}</p>
            {course.enrolled && !isAdmin && <div className="mt-5"><ProgressBar label={`${course.completed_lessons} of ${course.lesson_count} lessons complete`} percent={course.percent} /></div>}
            <div className="mt-5 flex flex-wrap gap-2">
              <Button as={Link} to={`/courses/${course.id}`} variant={course.enrolled || isAdmin ? "primary" : "outline"}>
                {isAdmin ? "Manage lessons" : course.enrolled ? "Open course" : "View course"}
              </Button>
              {!enrolledOnly && !isAdmin && !course.enrolled && <Button onClick={() => handleEnroll(course)} disabled={busyId === course.id}>{busyId === course.id ? "Enrolling..." : "Enroll"}</Button>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
