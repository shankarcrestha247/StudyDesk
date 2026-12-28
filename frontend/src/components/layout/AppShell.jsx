import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { useAuth } from "../../hooks/useAuth";
import ProfileMenu from "./ProfileMenu";
import logo from "../../assets/logo.png";
import { useSidebar } from "../../context/SidebarContext";

// Layout for logged-in pages: sidebar on the left, page on the right.
export default function AppShell() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const { sidebarCollapsed, setSidebarCollapsed } = useSidebar();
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
        : pathname.startsWith("/courses/") ? courseTitle || "Course"
          : pathname === "/courses" ? "Courses"
            : pathname === "/favourites" ? "Favourites"
              : pathname === "/announcements" ? "Announcements"
                : pathname === "/focus-timer" ? "Focus Timer"
                  : pathname === "/profile" ? "Profile"
                    : pathname === "/students" ? "Users"
                      : "StudyDesk";

  return (
    <div className="min-h-[calc(100vh-65px)] bg-slate-50 md:flex">
      {!mustAddPhoto && <Sidebar open={menuOpen} collapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)} onClose={() => setMenuOpen(false)} />}
      <div className="flex min-h-[calc(100vh-65px)] min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {!mustAddPhoto && <button type="button" aria-label="Open navigation menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 md:hidden"><span aria-hidden="true" className="text-xl">☰</span></button>}
            <img src={logo} alt="StudyDesk" className="h-8 w-auto md:hidden" />
            <div className="hidden text-sm text-slate-500 sm:block"><span>StudyDesk</span><span className="px-2">/</span><span className="font-semibold text-slate-800">{title}</span></div>
            <h1 className="truncate text-lg font-semibold text-slate-900 sm:hidden">{title}</h1>
          </div>
          <ProfileMenu />
        </header>
        <section className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 md:py-8 lg:px-10">
          <Outlet context={{ setCourseTitle }} />
        </section>
      </div>
    </div>
  );
}
