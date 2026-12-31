import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import AppShell from "./components/layout/AppShell";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Terms from "./pages/Terms";
import Dashboard from "./pages/Dashboard";
import Learning from "./pages/Learning";
import TopicDetail from "./pages/TopicDetail";
import TopicEditor from "./pages/TopicEditor";
import Favourites from "./pages/Favourites";
import Announcements from "./pages/Announcements";
import Notifications from "./pages/Notifications";
import FocusTimer from "./pages/FocusTimer";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import Students from "./pages/Students";
import CourseDetail from "./pages/CourseDetail";
import CourseEditor from "./pages/CourseEditor";
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<Terms />} />

        {/* Only for visitors who are NOT logged in */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Only for logged-in users, with the left sidebar */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/learnings" element={<Learning enrolledOnly />} />
            <Route path="/learnings/:id" element={<TopicDetail />} />
            <Route path="/courses" element={<Learning />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/focus-timer" element={<FocusTimer />} />
            <Route path="/profile" element={<Profile />} />

            {/* Only for admins */}
            <Route element={<AdminRoute />}>
              <Route path="/learnings/new" element={<TopicEditor />} />
              <Route path="/learnings/:id/edit" element={<TopicEditor />} />
              <Route path="/courses/new" element={<CourseEditor />} />
              <Route path="/courses/:id/edit" element={<CourseEditor />} />
              <Route path="/students" element={<Students />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
