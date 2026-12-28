import { Link, useLocation } from "react-router-dom";
import Button from "../ui/Button";
import ProfileMenu from "./ProfileMenu";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (user && pathname !== "/" && pathname !== "/terms" && pathname !== "/login" && pathname !== "/register") return null;

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 py-3 sm:px-6 lg:px-10">
        <Link
          to="/"
          aria-label="StudyDesk home"
          className="flex items-center gap-3 justify-self-start overflow-hidden rounded-xl bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          <img src={logo} alt="" className="h-9 w-9 object-contain sm:h-11 sm:w-11" />
          <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">StudyDesk</span>
        </Link>

        <span />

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
      </div>
    </header>
  );
}
