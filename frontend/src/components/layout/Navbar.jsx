import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

function LogoMark() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
      <rect width="38" height="38" rx="10" fill="#5b3df5" />
      <path
        d="M10 20l6 6 12-13"
        fill="none"
        stroke="#f2c230"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    navigate("/"); // go home first, then clear the user
    await logout();
  }

  return (
    <header className="border-b-4 border-gold bg-navy">
      <Container className="flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2.5 text-xl font-extrabold text-white">
          <LogoMark />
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