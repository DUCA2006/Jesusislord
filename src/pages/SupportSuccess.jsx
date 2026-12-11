import { Link, Navigate, useLocation } from "react-router-dom";
import { CheckCircle2, Heart } from "lucide-react";
import PublicHeader from "../components/PublicHeader.jsx";
import { formatNaira } from "../utils/format.js";

export default function SupportSuccess() {
  const location = useLocation();
  const { username, displayName, amount, name } = location.state || {};

  if (!username || !amount) {
    return <Navigate to="/discover" replace />;
  }

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto flex max-w-md flex-col items-center px-5 py-16 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 size={40} />
        </div>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Thank you{name ? `, ${name}` : ""}!</h1>
        <p className="mt-3 text-lg text-muted">
          You supported <span className="font-semibold text-paper">{displayName}</span> with{" "}
          <span className="font-bold text-brand">{formatNaira(amount)}</span>.
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
          <Heart size={14} className="text-brand" />
          Small support, big impact.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3">
          <Link to={`/${username}`} className="btn-primary w-full">
            Back to {displayName.split(" ")[0]}&apos;s page
          </Link>
          <Link to="/discover" className="btn-secondary w-full">
            Discover more creators
          </Link>
        </div>
      </main>
    </div>
  );
}
