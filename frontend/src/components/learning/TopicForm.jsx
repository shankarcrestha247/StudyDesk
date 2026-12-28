import { useState } from "react";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateTopic } from "../../utils/validators";

export default function TopicForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateTopic(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        course_id: Number(form.course_id),
        title: form.title.trim(),
        summary: form.summary.trim(),
        content: form.content.trim(),
      });
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Alert>{serverError}</Alert>
      <Input
        id="topic-title"
        name="title"
        label="Title"
        placeholder="e.g. HTML Basics"
        value={form.title}
        onChange={handleChange}
        error={errors.title}
      />
      <Textarea
        id="topic-summary"
        name="summary"
        label="Short summary"
        placeholder="One or two sentences that tell users what they will learn"
        rows={2}
        value={form.summary}
        onChange={handleChange}
        error={errors.summary}
      />
      <div>
        <Textarea
          id="topic-content"
          name="content"
          label="Lesson content"
          placeholder={"## What is HTML?\nHTML is the language of web pages.\n- Headings\n- Paragraphs"}
          rows={14}
          value={form.content}
          onChange={handleChange}
          error={errors.content}
        />
        <p className="mt-2 text-sm text-slate-500">
          Tip: start a line with <b>##</b> for a heading and with <b>-</b> for a bullet point. Every
          other line becomes a paragraph.
        </p>
      </div>
      <div className="flex gap-3">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
