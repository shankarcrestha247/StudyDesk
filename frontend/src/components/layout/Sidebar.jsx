import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Icon({ children }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const links = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: (
      <Icon>
        <path d="M3 11l9-8 9 8" />
        <path d="M5 10v10h14V10" />
      </Icon>
    ),
  },
  {
    to: "/learnings",
    label: "My Learning",
    icon: (
      <Icon>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5z" />
      </Icon>
    ),
  },
  {
    to: "/favourites",
    label: "Favourites",
    studentsOnly: true,
    icon: (
      <Icon>
        <path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0112 6.5 5.5 5.5 0 0121.5 12c-2.5 4.4-9.5 9-9.5 9z" />
      </Icon>
    ),
  },
  {
    to: "/students",
    label: "Students",
    adminOnly: true,
    icon: (
      <Icon>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0113 0" />
        <path d="M16 4.5a3.5 3.5 0 010 7M18 20a6.5 6.5 0 00-2.5-5" />
      </Icon>
    ),
  },
  {
    to: "/announcements",
    label: "Announcements",
    icon: (
      <Icon>
        <path d="M3 11v3a1 1 0 001 1h2l4 4V6L6 10H4a1 1 0 00-1 1z" />
        <path d="M15 9a4 4 0 010 6M18 6a8 8 0 010 12" />
      </Icon>
    ),
  },
  {
    to: "/focus-timer",
    label: "Focus Timer",
    icon: (
      <Icon>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M9 2h6" />
      </Icon>
    ),
  },
  {
    to: "/profile",
    label: "Profile",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0116 0" />
      </Icon>
    ),
  },
];

// Left bar, scrollable tab bar on phones.
export default function Sidebar() {
  const { user } = useAuth();
  const visibleLinks = links.filter((link) => {
    if (link.studentsOnly) return user.role === "student";
    if (link.adminOnly) return user.role === "admin";
    return true;
  });
  return (
    <aside className="md:w-60 md:flex-none">
      <nav
        aria-label="App menu"
        className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 md:flex-col md:overflow-visible md:p-3"
      >
        {visibleLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                isActive ? "bg-brand-600 text-white" : "text-slate-700 hover:bg-brand-100"
              }`
            }
          >
            {link.icon}
            {link.to === "/learnings" && user.role?.toLowerCase() === "admin"
              ? "Manage Topics"
              : link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
