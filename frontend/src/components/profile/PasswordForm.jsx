import { useState } from "react";
import Card from "../ui/Card";
import PasswordInput from "../ui/PasswordInput";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { changePassword } from "../../api/profile";
import { validatePasswordChange } from "../../utils/validators";

const EMPTY = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function PasswordForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setMessage("");
    const nextErrors = validatePasswordChange(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setForm(EMPTY);
      setMessage("Password changed.");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <h2 className="text-xl font-bold text-slate-900">Change password</h2>
      <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
        <Alert>{serverError}</Alert>
        <Alert type="success">{message}</Alert>
        <PasswordInput
          id="currentPassword"
          name="currentPassword"
          label="Current password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
          error={errors.currentPassword}
        />
        <PasswordInput
          id="newPassword"
          name="newPassword"
          label="New password"
          autoComplete="new-password"
          hint="At least 8 characters, with a letter and a number."
          value={form.newPassword}
          onChange={handleChange}
          error={errors.newPassword}
        />
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm new password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <div>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Change password"}
          </Button>
        </div>
      </form>
    </Card>
  );
}