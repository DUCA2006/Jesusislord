import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Info } from "lucide-react";
import Logo from "../components/Logo.jsx";
import { useAuth, TEMP_AUTH_MODE } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z" />
    </svg>
  );
}

export default function SignIn() {
  const { signedIn, isOnboarded, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();

  const from = location.state?.from;

  // Already signed in: skip this screen.
  if (signedIn) {
    return <Navigate to={isOnboarded ? from || "/dashboard" : "/onboarding"} replace />;
  }

  function handleGoogleContinue() {
    signIn();
    showToast("Signed in (temporary demo mode)");
    navigate(isOnboarded ? from || "/dashboard" : "/onboarding", { replace: true });
  }

  return (
    <div className="flex min-h-dvh flex-col bg-ink text-paper">
      <header className="px-5 pt-6">
        <Logo size={36} showWordmark />
      </header>

      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-5 py-10">
        <h1 className="text-3xl font-bold tracking-tight">Welcome</h1>
        <p className="mt-3 text-muted">
          Sign in to create your page and start receiving small support from people who believe in you.
        </p>

        <div className="mt-10 space-y-4">
          <button
            type="button"
            onClick={handleGoogleContinue}
            className="flex w-full items-center justify-center gap-3 rounded-pill bg-paper px-6 py-3.5 text-base font-semibold text-ink transition hover:brightness-95 active:scale-[0.98]"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <p className="text-center text-xs text-muted">
            By continuing, you agree to our{" "}
            <a href="/terms" className="font-medium text-paper underline">Terms</a> and{" "}
            <a href="/privacy" className="font-medium text-paper underline">Privacy Policy</a>.
          </p>
        </div>

        {TEMP_AUTH_MODE && (
          <div className="mt-8 flex gap-3 rounded-2xl border border-ink-border bg-ink-surface p-4 text-sm text-muted">
            <Info size={18} className="mt-0.5 shrink-0 text-brand" />
            <p>
              <span className="font-semibold text-paper">Temporary demo sign-in.</span> Real Google sign-in
              will be connected through Supabase in a later phase. Nothing is sent to Google or stored on a server
              right now.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
