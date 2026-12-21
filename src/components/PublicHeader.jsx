import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicHeader() {
  const { signedIn, isOnboarded, loading } = useAuth();

  return (
    <header>
      <div className="flex items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-2">
          <Link
            to="/discover"
            className="rounded-pill px-4 py-2 text-sm font-medium text-muted hover:text-paper"
          >
            Discover
          </Link>
          {!loading &&
            (signedIn ? (
              <Link
                to={isOnboarded ? "/dashboard" : "/onboarding"}
                className="btn-primary !px-4 !py-2 text-sm"
              >
                {isOnboarded ? "Dashboard" : "Complete your page"}
              </Link>
            ) : (
              <Link to="/signin" className="btn-primary !px-4 !py-2 text-sm">
                Sign in
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}
