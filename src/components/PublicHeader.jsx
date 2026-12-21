import { Link } from “react-router-dom”;
import Logo from “./Logo.jsx”;
import { useAuth } from “../context/AuthContext.jsx”;

export default function PublicHeader() {
const { signedIn, isOnboarded, loading } = useAuth();

return (
    <Logo />
    <nav className="flex items-center gap-2 sm:gap-4">
      <Link
        to="/discover"
        className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-[#D6DED9] transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
      >
        Discover
      </Link>
      {!loading &&
        (signedIn ? (
          <Link
            to={isOnboarded ? "/dashboard" : "/onboarding"}
            className="btn-primary !rounded-full !px-5 !py-2.5 text-sm shadow-lg shadow-emerald-950/20"
          >
            {isOnboarded ? "Dashboard" : "Complete your page"}
          </Link>
        ) : (
          <Link
            to="/signin"
            className="btn-primary !rounded-full !px-5 !py-2.5 text-sm shadow-lg shadow-emerald-950/20"
          >
            Sign in
          </Link>
        ))}
    </nav>
  </div>
</header>

);
}