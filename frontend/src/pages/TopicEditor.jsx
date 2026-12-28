import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import TopicForm from "../components/learning/TopicForm";
import TopicFiles from "../components/learning/TopicFiles";
import { getTopic, createTopic, updateTopic } from "../api/topics";

const EMPTY = { title: "", summary: "", content: "", course_id: "" };

// One page for both: create and update. Admin only.
export default function TopicEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const editing = Boolean(id);
  const courseId = new URLSearchParams(location.search).get("courseId");

  const [topic, setTopic] = useState(null); // the saved topic (used for its files)
  const [initial, setInitial] = useState(editing ? null : { ...EMPTY, course_id: courseId ?? "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editing) return;
    getTopic(id)
      .then((data) => {
        setTopic(data.topic);
        setInitial({
          title: data.topic.title,
          summary: data.topic.summary,
          content: data.topic.content,
          course_id: data.topic.course_id,
        });
      })
      .catch((err) => setError(err.message));
  }, [id, editing]);

  async function handleSubmit(data) {
    if (editing) {
      await updateTopic(id, data);
      navigate(`/courses/${topic.course_id}`);
    } else {
      // After creating, open the edit page so files can be added.
      const result = await createTopic(data);
      navigate(`/learnings/${result.topic.id}/edit`, { state: { created: true } });
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">
        {editing ? "Edit lesson" : "Add a lesson"}
      </h1>

      {location.state?.created && (
        <div className="mt-6">
          <Alert type="success">Lesson created. You can now add a cover image and a PDF below.</Alert>
        </div>
      )}

      <Card className="mt-8 sm:p-8">
        <Alert>{error}</Alert>
        {initial && (
          <TopicForm
            initial={initial}
            submitLabel={editing ? "Save changes" : "Create topic"}
            onSubmit={handleSubmit}
            onCancel={() => navigate(editing ? `/courses/${topic?.course_id ?? courseId ?? ""}` : `/courses/${courseId ?? ""}`)}
          />
        )}
        {!initial && !error && <p className="text-slate-600">Loading topic...</p>}
      </Card>

      {editing && topic && (
        <div className="mt-8">
          <TopicFiles topic={topic} onChange={setTopic} />
        </div>
      )}
    </div>
  );
}
