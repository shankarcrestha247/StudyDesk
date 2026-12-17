import { useState } from "react";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateAnnouncement } from "../../utils/validators";

// Used for both "post new" and "edit". onSubmit(data) must return a promise.
export default function AnnouncementForm({
  initial = { title: "", body: "" },
  submitLabel,
  onSubmit,
  onCancel,
}) {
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
    const nextErrors = validateAnnouncement(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({ title: form.title.trim(), body: form.body.trim() });
      setForm(initial);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Alert>{serverError}</Alert>
      <Input
        id={`title-${submitLabel}`}
        name="title"
        label="Title"
        placeholder="e.g. Mid-term exam timetable"
        value={form.title}
        onChange={handleChange}
        error={errors.title}
      />
      <Textarea
        id={`body-${submitLabel}`}
        name="body"
        label="Message"
        placeholder="Write the announcement here"
        value={form.body}
        onChange={handleChange}
        error={errors.body}
      />
      <div className="flex gap-3">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}