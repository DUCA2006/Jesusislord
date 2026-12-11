import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import PublicHeader from "../components/PublicHeader.jsx";
import Logo from "../components/Logo.jsx";
import { TEMP_AUTH_MODE, useAuth } from "../context/AuthContext.jsx";

export default function SignIn() {
  const { signedIn, isOnboarded, signIn } = useAuth();
  const location = useLocation();
  const from = location.state?.from || "/dashboard";

  if (signedIn) {
    return <Navigate to={isOnboarded ? from : "/onboarding"} replace />;
  }

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto flex max-w-md flex-col items-center px-5 py-16">
        <Logo size={56} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-center text-muted">
          Sign in to manage your page and receive support.
        </p>

        <div className="card mt-8 w-full">
          <button type="button" onClick={signIn} className="btn-primary w-full">
            Continue with Google
            <ArrowRight size={18} />
          </button>
          {TEMP_AUTH_MODE && (
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand" />
              Demo mode: Google sign-in is not connected yet. Continuing signs you in
              locally on this device only.
            </p>
          )}
        </div>

        <p className="mt-6 text-sm text-muted">
          New here?{" "}
          <Link to="/" className="font-semibold text-brand">
            Learn how it works
          </Link>
        </p>
      </main>
    </div>
  );
}
