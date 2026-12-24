import { useNavigate } from "react-router-dom";
import AvatarUploader from "../components/profile/AvatarUploader";
import ProfileForm from "../components/profile/ProfileForm";
import PasswordForm from "../components/profile/PasswordForm";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const mustAddPhoto = user.role === "student" && !user.avatar_url;

  function handleUserChange(nextUser) {
    updateUser(nextUser);
    if (mustAddPhoto && nextUser.avatar_url) navigate("/dashboard");
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Your profile</h1>
      <p className="mt-2 text-slate-600">Manage your photo, name and password.</p>

      {mustAddPhoto && (
        <div className="mt-6">
          <Alert type="info">
            Welcome to StudyDesk! Please add a profile photo to start learning.
          </Alert>
        </div>
      )}

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[18rem_1fr]">
        <AvatarUploader user={user} onChange={handleUserChange} />
        <div className="flex flex-col gap-6">
          <ProfileForm user={user} onChange={updateUser} />
          <PasswordForm />
        </div>
      </div>
    </div>
  );
}