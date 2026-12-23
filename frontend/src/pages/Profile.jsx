import AvatarUploader from "../components/profile/AvatarUploader";
import ProfileForm from "../components/profile/ProfileForm";
import PasswordForm from "../components/profile/PasswordForm";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user, updateUser } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Your profile</h1>
      <p className="mt-2 text-slate-600">Manage your photo, name and password.</p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[18rem_1fr]">
        <AvatarUploader user={user} onChange={updateUser} />
        <div className="flex flex-col gap-6">
          <ProfileForm user={user} onChange={updateUser} />
          <PasswordForm />
        </div>
      </div>
    </div>
  );
} 