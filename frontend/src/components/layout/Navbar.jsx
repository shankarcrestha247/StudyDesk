import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import Avatar from "../ui/Avatar";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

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
          to="/"
          aria-label="StudyDesk home"
          className="rounded-xl bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          <img src={logo} alt="StudyDesk" className="h-9 w-auto sm:h-11" />
        </Link>
        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden sm:block">
                <Button as={Link} to="/dashboard" variant="secondary">
                  Dashboard
                </Button>
              </div>
              <Link
                to="/profile"
                aria-label="Your profile"
                className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                <Avatar user={user} size="sm" />
              </Link>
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
