import { NavLink } from "react-router-dom";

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

// Left side menu on desktop, scrollable tab bar on phones.
export default function Sidebar() {
  return (
    <aside className="md:w-60 md:flex-none">
      <nav
        aria-label="App menu"
        className="flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 md:flex-col md:overflow-visible md:p-3"
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                isActive ? "bg-brand-50 text-brand-700 ring-1 ring-brand-200" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
