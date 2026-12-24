import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import ProgressBar from "../components/learning/ProgressBar";
import TopicCard from "../components/learning/TopicCard";
import { useAuth } from "../hooks/useAuth";
import { getTopics, deleteTopic, favouriteTopic, unfavouriteTopic } from "../api/topics";

export default function Learning() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";

  const [topics, setTopics] = useState([]);
  const [progress, setProgress] = useState({ completed: 0, total: 0, percent: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ
  useEffect(() => {
    getTopics()
      .then((data) => {
        setTopics(data.topics);
        setProgress(data.progress);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleFavourite(topic) {
    setError("");
    try {
      if (topic.favourite) await unfavouriteTopic(topic.id);
      else await favouriteTopic(topic.id);
      setTopics((current) =>
        current.map((t) => (t.id === topic.id ? { ...t, favourite: !t.favourite } : t)),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  // DELETE (admin funciton)
  async function handleDelete(topic) {
    if (!window.confirm(`Delete "${topic.title}"? Students' progress on it will be removed too.`)) {
      return;
    }
    setError("");
    try {
      await deleteTopic(topic.id);
      setTopics((current) => current.filter((t) => t.id !== topic.id));
    } catch (err) {
      setError(err.message);
    }
  }

  const nextTopic = topics.find((t) => !t.completed);
  const allDone = progress.total > 0 && progress.completed === progress.total;

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            {isAdmin ? "Learning topics" : "My Learning"}
          </h1>
          <p className="mt-2 text-slate-600">
            {isAdmin
              ? "Create and manage the topics that students read."
              : "Read one topic at a time and mark it as complete."}
          </p>
        </div>
        {isAdmin && (
          <Button as={Link} to="/learnings/new">
            Add topic
          </Button>
        )}
      </div>

      {!isAdmin && (
        <Card className="mt-8">
          <ProgressBar
            label={`${progress.completed} of ${progress.total} topics completed`}
            percent={progress.percent}
          />
          {allDone ? (
            <p className="mt-4 font-bold text-green-700">Great job! You completed every topic.</p>
          ) : (
            nextTopic && (
              <Button as={Link} to={`/learnings/${nextTopic.id}`} className="mt-5">
                {progress.completed === 0 ? "Start learning" : "Continue learning"}
              </Button>
            )
          )}
        </Card>
      )}

      <div className="mt-8 flex flex-col gap-5">
        <Alert>{error}</Alert>
        {loading && <p className="text-slate-600">Loading topics...</p>}
        {!loading && !error && topics.length === 0 && (
          <Card className="text-center text-slate-600">
            {isAdmin ? "No topics yet. Click Add topic to write the first one." : "No topics yet. Check back soon."}
          </Card>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {topics.map((topic, index) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            number={index + 1}
            isAdmin={isAdmin}
            onToggleFavourite={handleFavourite}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}