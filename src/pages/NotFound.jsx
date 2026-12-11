import { Link } from "react-router-dom";
import PublicHeader from "../components/PublicHeader.jsx";

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-ink">
      <PublicHeader />
      <main className="mx-auto flex max-w-md flex-col items-center px-5 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">404</p>
        <h1 className="mt-3 text-3xl font-bold text-paper">This page doesn't exist</h1>
        <p className="mt-3 text-muted">
          The link may be old or mistyped. Let's get you back to somewhere useful.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Go to homepage
        </Link>
      </main>
    </div>
  );
}
