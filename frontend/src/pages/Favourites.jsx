import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import TopicCard from "../components/learning/TopicCard";
import { useAuth } from "../hooks/useAuth";
import { getTopics, unfavouriteTopic } from "../api/topics";

export default function Favourites() {
  const { user } = useAuth();
  const isStudent = user.role === "student";

  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isStudent) return;
    getTopics()
      .then((data) => setTopics(data.topics.filter((t) => t.favourite)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [isStudent]);

  // Tapping the heart btn removes the topic from favourites.
  async function handleFavourite(topic) {
    setError("");
    try {
      await unfavouriteTopic(topic.id);
      setTopics((current) => current.filter((t) => t.id !== topic.id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (!isStudent) return <Navigate to="/learnings" replace />;

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Favourites</h1>
      <p className="mt-2 text-slate-600">Topics you saved so you can find them quickly.</p>

      <div className="mt-8 flex flex-col gap-5">
        <Alert>{error}</Alert>
        {loading && <p className="text-slate-600">Loading favourites...</p>}
        {!loading && !error && topics.length === 0 && (
          <Card className="text-center">
            <p className="text-slate-600">No favourites yet. Tap the heart on a topic to save it.</p>
            <div className="mt-4">
              <Button as={Link} to="/learnings">
                Browse topics
              </Button>
            </div>
          </Card>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
    </div>
  );
}