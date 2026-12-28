import { assetUrl } from "../../utils/assetUrl";

const ACCENTS = [
  { bg: "#5b3df5", shape: "#cdc7ff", ink: "#ffffff" },
  { bg: "#14b8a6", shape: "#99f6e4", ink: "#ffffff" },
  { bg: "#f2c230", shape: "#fde68a", ink: "#1f1d5c" },
  { bg: "#ff7a59", shape: "#fed7aa", ink: "#ffffff" },
];

export default function TopicCover({ topic, number }) {
  const label = String(number).padStart(2, "0");

  if (topic.cover_url) {
    return (
      <div className="relative">
        <img
          src={assetUrl(topic.cover_url)}
          alt=""
          className="aspect-video w-full rounded-xl object-cover"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-white px-2 py-0.5 font-display text-base font-extrabold text-navy shadow">
          {label}
        </span>
      </div>
    );
  }

  const accent = ACCENTS[(number - 1) % ACCENTS.length];
  return (
    <div
      className="relative aspect-video overflow-hidden rounded-xl"
      style={{ backgroundColor: accent.bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <circle cx="272" cy="34" r="72" fill={accent.shape} opacity=".35" />
        <circle cx="272" cy="34" r="44" fill="none" stroke={accent.shape} strokeWidth="3" opacity=".7" />
        <path d="M0 150Q80 108 160 140T320 118V180H0Z" fill={accent.shape} opacity=".3" />
        <rect x="26" y="26" width="46" height="6" rx="3" fill={accent.shape} />
        <rect x="26" y="40" width="30" height="6" rx="3" fill={accent.shape} opacity=".6" />
      </svg>
      <span
        className="absolute bottom-2 left-4 font-display text-6xl font-extrabold leading-none"
        style={{ color: accent.ink }}
      >
        {label}
      </span>
    </div>
  );
}