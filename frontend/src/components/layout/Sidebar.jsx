import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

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
    studentsOnly: true,
    icon: (
      <Icon>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5z" />
      </Icon>
    ),
  },
  {
    to: "/courses",
    label: "Courses",
    icon: (
      <Icon>
        <path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 014 16.5z" />
        <path d="M4 16.5A2.5 2.5 0 016.5 14H20M8 7h8M8 10h8" />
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
    label: "Users",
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
    studentsOnly: true,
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

// Fixed navigation rail on desktop and an accessible drawer on small screens.
export default function Sidebar({ open, collapsed = false, onToggleCollapse, onClose }) {
  const { user } = useAuth();
  const visibleLinks = links.filter((link) => {
    if (link.studentsOnly) return user.role === "student";
    if (link.adminOnly) return user.role === "admin";
    return true;
  });
  return (
    <>
      {open && <button type="button" aria-label="Close navigation menu" onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/40 md:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col border-r border-slate-200 bg-white transition-[width,transform] duration-200 md:sticky md:top-0 md:h-screen md:translate-x-0 dark:border-slate-800 dark:bg-slate-900 ${collapsed ? "md:w-24" : "md:w-[250px]"} ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className={`flex shrink-0 flex-col pb-2 ${collapsed ? "items-center" : "items-stretch px-6"}`}>
          <div className={`flex h-[68px] items-center ${collapsed ? "justify-center" : "justify-between"}`}>
            <Link to="/dashboard" onClick={onClose} aria-label="StudyDesk dashboard" className="flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
              <img src={logo} alt="" className={`shrink-0 object-contain ${collapsed ? "h-10 w-10" : "h-9 w-auto"}`} />
              <span className={`whitespace-nowrap text-lg font-bold text-slate-900 dark:text-slate-100 ${collapsed ? "md:hidden" : ""}`}>StudyDesk</span>
            </Link>
            {!collapsed && <button type="button" aria-label="Minimize sidebar" title="Minimize sidebar" aria-expanded="true" onClick={onToggleCollapse} className="hidden h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 md:grid dark:text-slate-300 dark:hover:bg-slate-800"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M14 9l-3 3 3 3" /></svg></button>}
          </div>
          {collapsed && <button type="button" aria-label="Expand sidebar" title="Expand sidebar" aria-expanded="false" onClick={onToggleCollapse} className="hidden h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 md:grid dark:text-slate-300 dark:hover:bg-slate-800"><svg viewBox="0 0 24 24" className="h-5 w-5 rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M14 9l-3 3 3 3" /></svg></button>}
        </div>
        <nav aria-label="App menu" className={`flex flex-1 flex-col gap-1 overflow-y-auto py-5 ${collapsed ? "px-2 md:px-2" : "px-3"}`}>
        {visibleLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            title={link.label}
            aria-label={link.label}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-lg py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${collapsed ? "justify-center px-0 md:px-0" : "px-3.5"} ${
                isActive ? "bg-brand-50 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              }`
            }
            onClick={onClose}
            end={link.to === "/dashboard"}
          >
            {link.icon}
            <span className={collapsed ? "md:hidden" : ""}>{link.label}</span>
          </NavLink>
        ))}
        </nav>
      </aside>
    </>
  );
}
