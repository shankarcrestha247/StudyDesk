import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    navigate("/"); // go home first, then clear the user
    await logout();
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex items-center justify-between py-3">
        <Link
          to={user ? "/dashboard" : "/"}
          className="flex items-center gap-2.5 rounded-lg text-xl font-extrabold text-slate-900 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          <img src="/studydesk-logo.png" alt="" className="h-10 w-10 object-contain" />
          <span>StudyDesk</span>
        </Link>
        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <Button size="nav" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="secondary" size="nav">
                Login
              </Button>
              <Button as={Link} to="/register" size="nav">
                Sign Up
              </Button>
            </>
          )}
        </nav>
      </Container>
    </header>
  );
}
