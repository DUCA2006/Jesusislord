import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, LogOut, Pencil, RotateCcw } from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

export default function Settings() {
  const { profile, signOut, resetDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate("/", { replace: true });
  }

  function handleResetDemo() {
    resetDemo();
    showToast("Demo data cleared");
    navigate("/", { replace: true });
  }

  const links = [
    { to: "/help", label: "Help" },
    { to: "/privacy", label: "Privacy policy" },
    { to: "/terms", label: "Terms of service" },
  ];

  return (
    <AppLayout>
      <PageHeader title="Settings" showBack={false} />

      <section className="card flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-ink">
          {profile.displayName
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((word) => word[0].toUpperCase())
            .join("") || "?"}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{profile.displayName || "Your account"}</p>
          <p className="truncate text-sm text-muted">
            {profile.username ? `doMeSmallThing.app/${profile.username}` : "Finish setting up your page"}
          </p>
        </div>
        <Link
          to="/edit-profile"
          aria-label="Edit profile"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border text-paper transition hover:border-brand"
        >
          <Pencil size={18} />
        </Link>
      </section>

      <section className="card mt-4 divide-y divide-ink-border !p-0">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center justify-between px-5 py-4 font-medium transition hover:text-brand"
          >
            {label}
            <ChevronRight size={18} className="text-muted" />
          </Link>
        ))}
      </section>

      <section className="card mt-4 space-y-3">
        <button
          type="button"
          onClick={handleSignOut}
          className="btn-secondary w-full !py-2.5 text-sm"
        >
          <LogOut size={16} />
          Sign out
        </button>
        <button
          type="button"
          onClick={handleResetDemo}
          className="flex w-full items-center justify-center gap-2 rounded-pill px-6 py-2.5 text-sm font-medium text-muted transition hover:text-paper"
        >
          <RotateCcw size={16} />
          Clear demo data
        </button>
      </section>

      <p className="mt-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} doMeSmallThing. Made in Nigeria.
      </p>
    </AppLayout>
  );
}
