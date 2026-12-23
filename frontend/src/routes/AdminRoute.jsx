import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

// Only admins can open the pages inside this route. Students go back to the dashboard.
export default function AdminRoute() {
  const { user } = useAuth();
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}