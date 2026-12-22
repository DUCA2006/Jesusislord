import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicHeader() {
  const { signedIn, isOnboarded, loading } = useAuth();

  const dashboardTo = isOnboarded ? "/dashboard" : "/onboarding";
  const dashboardLabel = isOnboarded ? "Dashboard" : "Complete your page";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="Home">
          <Logo />
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/discover"
            className="rounded-full px-4 py-2 text-sm font-medium text-[#064E3B] transition hover:bg-emerald-50"
          >
            Discover
          </Link>

          {!loading &&
            (signedIn ? (
              <Link
                to={dashboardTo}
                className="rounded-full bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#053F30]"
              >
                {dashboardLabel}
              </Link>
            ) : (
              <Link
                to="/signin"
                className="rounded-full bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#053F30]"
              >
                Sign in
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}
