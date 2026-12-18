import { Navigate, useLocation } from "react-router-dom";
import { useState } from "react";
import Logo from "../components/Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

function GoogleIcon() {
  return null;
}

export default function SignIn() {
  const { signedIn, isOnboarded, signIn, loading } = useAuth();
  const location = useLocation();
  const { showToast } = useToast();
  const [busy, setBusy] = useState(false);

  const from = location.state?.from;

  if (loading) {
    return <div>Loading…</div>;
  }

  if (signedIn) {
    return (
      <Navigate
        to={isOnboarded ? from || "/dashboard" : "/onboarding"}
        replace
      />
    );
  }

  async function handleGoogleContinue() {
    if (busy) return;

    try {
      setBusy(true);
      await signIn();
    } catch (error) {
      console.error(error);
      showToast(error.message || "Unable to sign in with Google.");
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-5 py-10">
      <h1 className="text-3xl font-bold tracking-tight">
        Welcome
      </h1>
      <p className="mt-3 text-muted">
        Sign in to create your page and start receiving small support from people who believe in you.
      </p>
      <div className="mt-10 space-y-4">
        <button
          type="button"
          onClick={handleGoogleContinue}
          disabled={busy}
          className="flex w-full items-center justify-center gap-3 rounded-pill bg-paper px-6 py-3.5 text-base font-semibold text-ink transition hover:brightness-95 disabled:opacity-60"
        >
          <GoogleIcon />
          {busy ? "Connecting..." : "Continue with Google"}
        </button>
        <p className="text-center text-xs text-muted">
          By continuing, you agree to our{" "}
          <a href="/terms" className="font-medium text-paper underline">
            Terms
          </a>{" "}
          and{" "}
          <a href="/privacy" className="font-medium text-paper underline">
            Privacy Policy
          </a>.
        </p>
      </div>
    </main>
  );
}
