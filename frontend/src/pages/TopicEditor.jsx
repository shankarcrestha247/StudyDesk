import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import TopicForm from "../components/learning/TopicForm";
import { getTopic, createTopic, updateTopic } from "../api/topics";

const EMPTY = { title: "", summary: "", content: "" };

// One page for both create and edit/update. Admin only.
export default function TopicEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [initial, setInitial] = useState(editing ? null : EMPTY);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editing) return;
    getTopic(id)
      .then((data) =>
        setInitial({
          title: data.topic.title,
          summary: data.topic.summary,
          content: data.topic.content,
        }),
      )
      .catch((err) => setError(err.message));
  }, [id, editing]);

  async function handleSubmit(data) {
    if (editing) await updateTopic(id, data);
    else await createTopic(data);
    navigate("/learnings");
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">
        {editing ? "Edit topic" : "Add a new topic"}
      </h1>
      <Card className="mt-8 sm:p-8">
        <Alert>{error}</Alert>
        {initial && (
          <TopicForm
            initial={initial}
            submitLabel={editing ? "Save changes" : "Create topic"}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/learnings")}
          />
        )}
        {!initial && !error && <p className="text-slate-600">Loading topic...</p>}
      </Card>
    </div>
  );
}