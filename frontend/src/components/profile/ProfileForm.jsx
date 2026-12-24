import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { updateProfile } from "../../api/profile";
import { validateProfile } from "../../utils/validators";

export default function ProfileForm({ user, onChange }) {
  const [name, setName] = useState(user.name);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setMessage("");
    const nextErrors = validateProfile({ name });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const data = await updateProfile({ name: name.trim() });
      onChange(data.user);
      setMessage("Profile updated.");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <h2 className="text-xl font-bold text-slate-900">Your details</h2>
      <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
        <Alert>{serverError}</Alert>
        <Alert type="success">{message}</Alert>
        <Input
          id="profile-name"
          name="name"
          label="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <Input id="profile-email" label="Email" value={user.email} disabled readOnly />
        <Input id="profile-role" label="Role" value={user.role} disabled readOnly />
        <div>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </Card>
  );
}