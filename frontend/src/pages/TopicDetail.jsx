import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import ProgressBar from "../components/learning/ProgressBar";
import FavouriteButton from "../components/learning/FavouriteButton";
import TopicContent from "../components/learning/TopicContent";
import { useAuth } from "../hooks/useAuth";
import {
  getTopic,
  getTopics,
  deleteTopic,
  completeTopic,
  uncompleteTopic,
  favouriteTopic,
  unfavouriteTopic,
} from "../api/topics";

export default function TopicDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user.role === "admin";

  const [topic, setTopic] = useState(null);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getTopic(id)
      .then((data) => setTopic(data.topic))
      .catch((err) => setError(err.message));
    if (!isAdmin) {
      getTopics()
        .then((data) => setProgress(data.progress))
        .catch(() => {});
    }
  }, [id, isAdmin]);

  // PROGRESS: mark as complete / not complete
  async function toggleComplete() {
    setError("");
    setBusy(true);
    try {
      const data = topic.completed ? await uncompleteTopic(id) : await completeTopic(id);
      setTopic({ ...topic, completed: !topic.completed });
      setProgress(data.progress);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function toggleFavourite() {
    setError("");
    try {
      if (topic.favourite) await unfavouriteTopic(id);
      else await favouriteTopic(id);
      setTopic({ ...topic, favourite: !topic.favourite });
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${topic.title}"? Students' progress on it will be removed too.`)) {
      return;
    }
    try {
      await deleteTopic(id);
      navigate("/learnings");
    } catch (err) {
      setError(err.message);
    }
  }

  if (!topic) {
    return (
      <div>
        <Alert>{error}</Alert>
        {!error && <p className="text-slate-600">Loading topic...</p>}
        {error && (
          <Button as={Link} to="/learnings" variant="outline" className="mt-4">
            Back to topics
          </Button>
        )}
      </div>
    );
  }

  return (
    <div>
      <Link to="/learnings" className="text-sm font-bold text-brand-700 hover:underline">
        &larr; All topics
      </Link>

      <Card className="mt-4 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{topic.title}</h1>
            <p className="mt-2 text-slate-500">{topic.read_minutes} min read</p>
          </div>
          {!isAdmin && <FavouriteButton active={topic.favourite} onToggle={toggleFavourite} />}
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <Alert>{error}</Alert>
        </div>

        <div className="mt-4">
          <TopicContent content={topic.content} />
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6">
          {isAdmin ? (
            <div className="flex gap-3">
              <Button as={Link} to={`/learnings/${topic.id}/edit`} variant="outline">
                Edit topic
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                Delete topic
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div>
                <Button onClick={toggleComplete} disabled={busy} variant={topic.completed ? "outline" : "primary"}>
                  {topic.completed ? "Completed. Mark as not complete" : "Mark as complete"}
                </Button>
              </div>
              {progress && (
                <ProgressBar
                  label={`Your progress: ${progress.completed} of ${progress.total} topics`}
                  percent={progress.percent}
                />
              )}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}