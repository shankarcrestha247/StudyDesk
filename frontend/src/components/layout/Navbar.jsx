import { Link, NavLink } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import ProfileMenu from "./ProfileMenu";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="border-b-4 border-gold bg-navy">
      <Container className="grid grid-cols-[1fr_auto_1fr] items-center py-3">
        <Link
          to="/"
          aria-label="StudyDesk home"
          className="justify-self-start rounded-xl bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-300"
        >
          <img src={logo} alt="StudyDesk" className="h-9 w-auto sm:h-11" />
        </Link>

        <nav aria-label="Main" className="justify-self-center">
          {user && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `border-b-4 px-2 py-1 text-base font-bold text-white transition-colors sm:text-lg ${
                  isActive ? "border-gold" : "border-transparent hover:border-white/40"
                }`
              }
            >
              Dashboard
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          {user ? (
            <ProfileMenu />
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
        </div>
      </Container>
    </header>
  );
}