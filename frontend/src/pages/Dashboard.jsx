import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import { getAnnouncements } from "../api/announcements";
import { getCourses } from "../api/courses";
import { useAuth } from "../hooks/useAuth";
import { formatDateTime } from "../utils/formatDate";

function Stat({ label, value, detail }) {
  return (
    <Card className="rounded-xl border-slate-200 p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 font-display text-4xl font-extrabold text-navy">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{detail}</p>
    </Card>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";
  const [courses, setCourses] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.allSettled([getCourses(), getAnnouncements()]).then(([courseResult, announcementResult]) => {
      if (courseResult.status === "fulfilled") setCourses(courseResult.value.courses);
      else setError(courseResult.reason.message);
      if (announcementResult.status === "fulfilled") setAnnouncements(announcementResult.value.announcements.slice(0, 3));
      else setError((current) => current || announcementResult.reason.message);
    }).finally(() => setLoading(false));
  }, []);

  const enrolledCourses = useMemo(() => courses.filter((course) => course.enrolled), [courses]);
  const activeCourses = isAdmin ? courses : enrolledCourses;
  const completedLessons = enrolledCourses.reduce((sum, course) => sum + Number(course.completed_lessons), 0);
  const totalLessons = enrolledCourses.reduce((sum, course) => sum + Number(course.lesson_count), 0);
  const completedCourses = enrolledCourses.filter((course) => course.completed).length;
  const nextCourse = enrolledCourses.find((course) => !course.completed && Number(course.lesson_count) > 0);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Welcome back, {user.name}</h1>
          <p className="mt-2 text-slate-600">{isAdmin ? "Manage courses and keep up with the latest updates." : "A quick look at your courses and learning progress."}</p>
        </div>
        <Button as={Link} to={isAdmin ? "/courses" : "/learnings"}>
          {isAdmin ? "Manage courses" : "My learning"}
        </Button>
      </div>

      <Alert>{error}</Alert>
      {loading && <p className="text-slate-600">Loading your dashboard...</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isAdmin ? <>
          <Stat label="Courses" value={courses.length} detail="In the course catalog" />
          <Stat label="Lessons" value={courses.reduce((sum, course) => sum + Number(course.lesson_count), 0)} detail="Across all courses" />
          <Stat label="Announcements" value={announcements.length} detail="Recent updates loaded" />
        </> : <>
          <Stat label="Enrolled courses" value={enrolledCourses.length} detail="Courses in your learning list" />
          <Stat label="Lessons completed" value={completedLessons} detail={`${totalLessons} lessons across enrolled courses`} />
          <Stat label="Courses completed" value={completedCourses} detail="Every lesson completed" />
        </>}
      </div>

      {!isAdmin && nextCourse && (
        <Card className="overflow-hidden rounded-xl border-slate-200 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Continue learning</p>
              <h2 className="mt-2 break-words text-2xl font-extrabold text-navy [overflow-wrap:anywhere]">{nextCourse.title}</h2>
              <p className="mt-3 text-sm text-slate-600">{nextCourse.completed_lessons} of {nextCourse.lesson_count} lessons completed</p>
            </div>
            <Button as={Link} to={`/courses/${nextCourse.id}`}>Continue course</Button>
          </div>
        </Card>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-[1.35fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-slate-900">{isAdmin ? "Courses" : "Your courses"}</h2>
            <Link to={isAdmin ? "/courses" : "/learnings"} className="text-sm font-bold text-brand-700 hover:underline">View all</Link>
          </div>
          {activeCourses.length === 0 && !loading ? (
            <EmptyState
              title={isAdmin ? "No courses yet" : "No enrolled courses yet"}
              text={isAdmin ? "Create a course to get started." : "Browse the course catalog and enroll to begin."}
              action={<Button as={Link} to={isAdmin ? "/courses/new" : "/courses"}>{isAdmin ? "Create course" : "Browse courses"}</Button>}
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {activeCourses.slice(0, 4).map((course) => (
                <Card key={course.id} className="flex min-w-0 flex-col rounded-xl border-slate-200 p-5 shadow-sm">
                  <p className="text-sm font-medium text-slate-500">{course.level} · {course.lesson_count} lessons</p>
                  <h3 className="mt-2 break-words text-lg font-semibold text-slate-900 [overflow-wrap:anywhere]">{course.title}</h3>
                  {!isAdmin && <p className="mt-2 text-sm text-slate-600">{course.completed_lessons} of {course.lesson_count} lessons completed</p>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <Button as={Link} to={`/courses/${course.id}`} variant="outline">{isAdmin ? "Manage course" : "Open course"}</Button>
                    {isAdmin && <Button as={Link} to={`/learnings/new?courseId=${course.id}`}>Add lesson</Button>}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-slate-900">Announcements</h2>
            <Link to="/announcements" className="text-sm font-bold text-brand-700 hover:underline">View all</Link>
          </div>
          {announcements.length === 0 && !loading ? (
            <Card className="text-slate-600">No announcements yet. New updates will appear here.</Card>
          ) : (
            <div className="flex flex-col gap-3">
              {announcements.map((announcement) => (
                <Card key={announcement.id} className="rounded-xl border-slate-200 p-5 shadow-sm">
                  <h3 className="break-words font-semibold text-slate-900 [overflow-wrap:anywhere]">{announcement.title}</h3>
                  <p className="mt-2 line-clamp-3 whitespace-pre-wrap break-words text-sm text-slate-600 [overflow-wrap:anywhere]">{announcement.body}</p>
                  <p className="mt-3 text-xs text-slate-500">{formatDateTime(announcement.created_at)}</p>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
