import { Navigate, Outlet, useLocation } from "react-router-dom";
import Container from "./Container";
import Sidebar from "./Sidebar";
import { useAuth } from "../../hooks/useAuth";

// Layout for logged-in pages: sidebar on the left, page on the right.
export default function AppShell() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  // Students must add a profile picture before using the app.
  // (It is optional for admins.) Until then, the only page they can open is /profile.
  const mustAddPhoto = user.role === "student" && !user.avatar_url;
  if (mustAddPhoto && pathname !== "/profile") {
    return <Navigate to="/profile" replace />;
  }

  return (
    <Container className="flex flex-col gap-6 py-6 md:flex-row md:gap-8 md:py-10">
      {!mustAddPhoto && <Sidebar />}
      <section className="min-w-0 flex-1">
        <Outlet />
      </section>
    </Container>
  );
}