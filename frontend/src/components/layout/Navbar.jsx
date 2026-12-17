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
    <header className="bg-black shadow-lg shadow-black/10">
      <Container className="flex items-center justify-between py-3">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg text-xl font-extrabold text-white transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-300"
        >
          <img src="/studydesk-logo.png" alt="" className="h-10 w-10 object-contain" />
          <span className="hidden sm:inline">StudyDesk</span>
        </Link>
        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <Button as={Link} to="/dashboard" variant="secondary">
                Dashboard
              </Button>
              <Button onClick={handleLogout}>Log out</Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="secondary">
                Login
              </Button>
              <Button as={Link} to="/register">
                Sign Up
              </Button>
            </>
          )}
        </nav>
      </Container>
    </header>
  );
}
