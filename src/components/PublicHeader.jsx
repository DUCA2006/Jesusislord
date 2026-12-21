import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicHeader() {
  const { signedIn, isOnboarded, loading } = useAuth();
  
  return (
    <header
      style={{
        backgroundColor: "#064E3B",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
        width: "100%",
        position: "relative",
        zIndex: 50,
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" aria-label="doMeSmallThing home">
          <Logo size={40} showWordmark />
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            to="/discover"
            className="rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Discover
          </Link>
          {!loading &&
            (signedIn ? (
              <Link
                to={isOnboarded ? "/dashboard" : "/onboarding"}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#064E3B] transition hover:bg-[#FAFAF7]"
              >
                {isOnboarded ? "Dashboard" : "Complete your page"}
              </Link>
            ) : (
              <Link
                to="/signin"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#064E3B] transition hover:bg-[#FAFAF7]"
              >
                Sign in
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}