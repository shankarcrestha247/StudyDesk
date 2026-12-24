import { assetUrl } from "../../utils/assetUrl";

const sizes = {
  sm: "h-9 w-9 text-sm",
  md: "h-14 w-14 text-xl",
  xl: "h-36 w-36 text-5xl",
};

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase() || "?";
}

// Shows the profile picture, or the person's initials if it's emprty.
export default function Avatar({ user, size = "md", className = "" }) {
  const src = assetUrl(user?.avatar_url);
  const base = `${sizes[size]} shrink-0 rounded-full ${className}`;

  if (src) {
    return (
      <img
        src={src}
        alt={`${user.name}'s profile picture`}
        className={`${base} border-2 border-white object-cover shadow`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${base} grid place-items-center bg-brand-600 font-extrabold text-white`}
    >
      {getInitials(user?.name)}
    </span>
  );
}