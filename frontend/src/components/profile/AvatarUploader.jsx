import { useRef, useState } from "react";
import Card from "../ui/Card";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { uploadAvatar, removeAvatar } from "../../api/profile";
import { validateImageFile } from "../../utils/validators";

export default function AvatarUploader({ user, onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const isAdmin = user.role === "admin";

  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = ""; 
    if (!file) return;

    setError("");
    setMessage("");
    const problem = validateImageFile(file);
    if (problem) return setError(problem);

    setBusy(true);
    try {
      const data = await uploadAvatar(file);
      onChange(data.user);
      setMessage("Profile picture updated.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const data = await removeAvatar();
      onChange(data.user);
      setMessage("Profile picture removed.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="flex flex-col items-center text-center">
      <Avatar user={user} size="xl" />
      <h2 className="mt-4 text-xl font-bold text-slate-900">Profile photo</h2>
      <p className="mt-1 text-sm text-slate-600">
        {isAdmin
          ? "Optional for administrators."
          : "Required for students. A clear photo helps your teachers recognise you."}{" "}
        JPG, PNG or WebP, up to 2 MB.
      </p>

      <div className="mt-5 flex w-full flex-col gap-2">
        <Alert>{error}</Alert>
        <Alert type="success">{message}</Alert>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          aria-label="Profile picture file"
          className="hidden"
          onChange={handleFile}
        />
        <Button onClick={() => inputRef.current.click()} disabled={busy}>
          {busy ? "Working..." : user.avatar_url ? "Change photo" : "Upload photo"}
        </Button>
        {/* Only admins can remove their photo. Students can only replace it. */}
        {isAdmin && user.avatar_url && (
          <Button variant="danger" onClick={handleRemove} disabled={busy}>
            Remove photo
          </Button>
        )}
      </div>
    </Card>
  );
}