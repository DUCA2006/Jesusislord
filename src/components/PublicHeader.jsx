import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

export default function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-border bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link to="/" aria-label="doMeSmallThing home">
          <Logo size={36} showWordmark />
        </Link>
        <nav className="flex items-center gap-2">
          <Link to="/discover" className="rounded-pill px-4 py-2 text-sm font-medium text-muted hover:text-paper">
            Discover
          </Link>
          <Link to="/signin" className="btn-primary !px-4 !py-2 text-sm">
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
