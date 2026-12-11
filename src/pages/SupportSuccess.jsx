import { Link, Navigate, useLocation } from "react-router-dom";
import { CheckCircle2, Heart } from "lucide-react";
import PublicHeader from "../components/PublicHeader.jsx";
import { formatNaira } from "../utils/format.js";

export default function SupportSuccess() {
  const { state } = useLocation();

  // If someone opens this page directly, there is no support to show.
  if (!state?.displayName) {
    return <Navigate to="/discover" replace />;
  }

  const { username, displayName, amount, name, message } = state;

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto flex max-w-md flex-col items-center px-5 py-16 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-brand/40 bg-brand-soft">
          <CheckCircle2 size={44} className="text-brand" />
        </div>

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-brand">
          Demo complete
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          Thank you, {name}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          You sent{" "}
          <span className="font-semibold text-paper">{formatNaira(amount)}</span> to{" "}
          <span className="font-semibold text-paper">{displayName}</span>. Small support,
          big impact.
        </p>

        {message && (
          <blockquote className="card mt-6 w-full text-left text-sm italic text-muted">
            “{message}”
          </blockquote>
        )}

        <div className="mt-6 flex items-center gap-2 rounded-full border border-ink-border bg-surface px-4 py-2 text-xs text-muted">
          <Heart size={14} className="text-brand" />
          doMeSmallThing
        </div>

        <div className="mt-10 flex w-full flex-col gap-3">
          <Link to={`/${username}`} className="btn-primary w-full">
            Back to {displayName.split(" ")[0]}
          </Link>
          <Link to="/discover" className="btn-secondary w-full">
            Discover creators
          </Link>
        </div>
      </main>
    </div>
  );
}
