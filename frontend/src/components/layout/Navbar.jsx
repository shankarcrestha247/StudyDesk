import { Link, NavLink } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import ProfileMenu from "./ProfileMenu";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="grid grid-cols-[1fr_auto_1fr] items-center py-3">
        <Link
          to="/"
          aria-label="StudyDesk home"
          className="justify-self-start overflow-hidden rounded-xl bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          <img src={logo} alt="StudyDesk" className="h-9 w-auto sm:h-11" />
        </Link>

        <nav aria-label="Main" className="justify-self-center">
          {user && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `border-b-4 px-2 py-1 text-base font-bold text-slate-900 transition-colors sm:text-lg ${
                  isActive ? "border-brand-600" : "border-transparent hover:border-slate-300"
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
              <Button
                as={Link}
                to="/login"
                variant="primary"
                className="border border-brand-600 hover:bg-white hover:text-brand-700"
              >
                Login
              </Button>
              <Button
                as={Link}
                to="/register"
                variant="primary"
                className="border border-brand-600 hover:bg-white hover:text-brand-700"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
