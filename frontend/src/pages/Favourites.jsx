import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import TopicCard from "../components/learning/TopicCard";
import FavouriteButton from "../components/learning/FavouriteButton";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";
import { getTopics, unfavouriteTopic } from "../api/topics";
import { getCourses, unfavouriteCourse } from "../api/courses";

export default function Favourites() {
  const { user } = useAuth();
  const isStudent = user.role === "student";

  const [topics, setTopics] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isStudent) return;
    Promise.all([getTopics(), getCourses()])
      .then(([topicData, courseData]) => {
        setTopics(topicData.topics.filter((topic) => topic.favourite));
        setCourses(courseData.courses.filter((course) => course.favourite));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [isStudent]);

  // Tapping the heart here removes the topic from this list.
  async function handleFavourite(topic) {
    setError("");
    try {
      await unfavouriteTopic(topic.id);
      setTopics((current) => current.filter((t) => t.id !== topic.id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCourseFavourite(course) {
    setError("");
    try {
      await unfavouriteCourse(course.id);
      setCourses((current) => current.filter((item) => item.id !== course.id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (!isStudent) return <Navigate to="/learnings" replace />;

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Favourites</h1>
      <p className="mt-2 text-slate-600">Courses and lessons you saved so you can find them quickly.</p>

      <div className="mt-8 flex flex-col gap-5">
        <Alert>{error}</Alert>
        {loading && <p className="text-slate-600">Loading favourites...</p>}
        {!loading && !error && topics.length === 0 && courses.length === 0 && (
          <EmptyState
            title="No favourites yet"
            text="Tap the heart on a course or lesson to save it here."
            action={
              <Button as={Link} to="/learnings">
                Browse topics
              </Button>
            }
          />
        )}
      </div>

      {courses.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-2xl font-extrabold text-slate-900">Courses</h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {courses.map((course) => (
              <Card key={course.id} className="flex min-w-0 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-bold uppercase tracking-wide text-brand-700">{course.level}</span>
                    <h3 className="mt-2 break-words text-xl font-bold text-slate-900 [overflow-wrap:anywhere]">{course.title}</h3>
                  </div>
                  <FavouriteButton active onToggle={() => handleCourseFavourite(course)} />
                </div>
                <p className="mt-3 flex-1 break-words text-slate-600 [overflow-wrap:anywhere]">{course.description}</p>
                <Link to={`/courses/${course.id}`} className="mt-4 font-bold text-brand-700 hover:underline">Open course | {course.lesson_count} lessons</Link>
              </Card>
            ))}
          </div>
        </section>
      )}

      {topics.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-2xl font-extrabold text-slate-900">Lessons</h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {topics.map((topic, index) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                number={index + 1}
                isAdmin={false}
                onToggleFavourite={handleFavourite}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
