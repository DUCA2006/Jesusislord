import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicHeader() {
  const { signedIn, isOnboarded, loading } = useAuth();

  const dashboardTo = isOnboarded ? "/dashboard" : "/onboarding";
  const dashboardLabel = isOnboarded ? "Dashboard" : "Complete your page";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#0B0F0D]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="Home">
          <Logo />
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/discover"
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
          >
            Discover
          </Link>

          {!loading &&
            (signedIn ? (
              <Link
                to={dashboardTo}
                className="rounded-full bg-[#2BE57F] px-5 py-2.5 text-sm font-semibold text-[#04150C] shadow-[0_0_20px_-4px_rgba(43,229,127,0.45)] transition hover:bg-[#4BEF92]"
              >
                {dashboardLabel}
              </Link>
            ) : (
              <Link
                to="/signin"
                className="rounded-full bg-[#2BE57F] px-5 py-2.5 text-sm font-semibold text-[#04150C] shadow-[0_0_20px_-4px_rgba(43,229,127,0.45)] transition hover:bg-[#4BEF92]"
              >
                Sign in
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}
