import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { useAuth } from "../../hooks/useAuth";
import ProfileMenu from "./ProfileMenu";
import logo from "../../assets/logo.png";
import { useSidebar } from "../../context/SidebarContext";
import { useNotifications } from "../../hooks/useNotifications";

// Layout for logged-in pages: sidebar on the left, page on the right.
export default function AppShell() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const { sidebarCollapsed, setSidebarCollapsed } = useSidebar();
  const { unreadCount } = useNotifications();
  const [menuOpen, setMenuOpen] = useState(false);
  const [courseTitle, setCourseTitle] = useState("");
  useEffect(() => { setMenuOpen(false); setCourseTitle(""); }, [pathname]);
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  // Students must add a profile picture before using the app.
  // (It is optional for admins.) Until then, the only page they can open is /profile.
  const mustAddPhoto = user.role === "student" && !user.avatar_url;
  if (mustAddPhoto && pathname !== "/profile") {
    return <Navigate to="/profile" replace />;
  }
  if (user.role === "admin" && pathname === "/focus-timer") {
    return <Navigate to="/dashboard" replace />;
  }

  const title = pathname.startsWith("/dashboard") ? "Dashboard"
    : pathname.startsWith("/learnings/") ? "Lesson"
      : pathname === "/learnings" ? "My Learning"
        : pathname.startsWith("/courses/new") ? "New Course"
          : pathname.startsWith("/courses/") ? courseTitle || "Course"
            : pathname === "/courses" ? "Courses"
              : pathname === "/favourites" ? "Favourites"
                : pathname === "/announcements" ? "Announcements"
                  : pathname === "/notifications" ? "Notifications"
                    : pathname === "/focus-timer" ? "Focus Timer"
                      : pathname === "/profile" ? "Profile"
                        : pathname === "/students" ? "Users"
                          : "StudyDesk";

  const onNotificationsPage = pathname === "/notifications";

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-50 md:flex dark:bg-slate-950">
      {!mustAddPhoto && <Sidebar open={menuOpen} collapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)} onClose={() => setMenuOpen(false)} />}
      <div className="flex min-h-[calc(100vh-65px)] min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex min-w-0 items-center gap-3">
            {!mustAddPhoto && (
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
                className="grid h-10 w-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 md:hidden dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span aria-hidden="true" className="text-xl">☰</span>
              </button>
            )}
            <img src={logo} alt="StudyDesk" className="h-8 w-auto md:hidden" />
            <div className="hidden text-sm text-slate-500 sm:block dark:text-slate-400">
              <span>StudyDesk</span>
              <span className="px-2">/</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{title}</span>
            </div>
            <h1 className="truncate text-lg font-semibold text-slate-900 sm:hidden dark:text-slate-100">{title}</h1>
          </div>

          <div className="flex items-center gap-2.5">
            {!mustAddPhoto && (
              <Link
                to="/notifications"
                aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications"}
                title="Notifications"
                className={`relative grid h-10 w-10 place-items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                  onNotificationsPage
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 01-3.46 0" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 grid min-w-[16px] place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-4 text-white ring-2 ring-white dark:ring-slate-900">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Link>
            )}
            <ProfileMenu />
          </div>
        </header>
        <section className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 md:py-8 lg:px-10">
          <Outlet context={{ setCourseTitle }} />
        </section>
      </div>
    </div>
  );
}
