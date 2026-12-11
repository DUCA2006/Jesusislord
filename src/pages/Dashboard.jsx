import { Link, Navigate } from "react-router-dom";
import { Copy, Eye, Pencil, Heart, Users, Wallet, Settings as SettingsIcon } from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { recentSupport } from "../data/creators.js";
import { formatNaira } from "../utils/format.js";

// Sample figures until the backend is connected in Phase 3.
const sampleStats = {
  totalReceived: 285000,
  supporters: 146,
  profileViews: 3240,
};

export default function Dashboard() {
  const { profile, isOnboarded } = useAuth();
  const { showToast } = useToast();

  if (!isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  const shareLink = `${window.location.host}/${profile.username}`;
  const initials = profile.displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/${profile.username}`);
      showToast("Link copied");
    } catch {
      showToast("Long-press the link to copy it");
    }
  }

  const stats = [
    { label: "Total received", value: formatNaira(sampleStats.totalReceived), icon: Wallet },
    { label: "Supporters", value: sampleStats.supporters, icon: Users },
    { label: "Profile views", value: sampleStats.profileViews.toLocaleString("en-NG"), icon: Eye },
  ];

  return (
    <AppLayout>
      {/* Greeting */}
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Welcome back</p>
          <h1 className="text-2xl font-bold tracking-tight">{profile.displayName}</h1>
        </div>
        {profile.avatar ? (
          <img src={profile.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-ink">
            {initials}
          </div>
        )}
      </header>

      {/* Public link */}
      <section className="card mt-6 border-brand/40">
        <p className="text-sm text-muted">Your public page</p>
        <p className="mt-1 break-all text-base font-semibold text-paper">{shareLink}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={handleCopy} className="btn-primary !py-2.5 text-sm">
            <Copy size={16} />
            Copy link
          </button>
          <Link to={`/${profile.username}`} className="btn-secondary !py-2.5 text-sm">
            View page
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-6 grid grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card !p-4">
            <Icon size={18} className="text-brand" />
            <p className="mt-3 text-base font-bold leading-tight sm:text-lg">{value}</p>
            <p className="mt-1 text-xs text-muted">{label}</p>
          </div>
        ))}
      </section>

      {/* Quick actions */}
      <section className="mt-6 grid grid-cols-2 gap-3">
        <Link to="/edit-profile" className="card flex items-center gap-3 transition hover:border-brand">
          <Pencil size={18} className="text-brand" />
          <span className="font-semibold">Edit profile</span>
        </Link>
        <Link to="/settings" className="card flex items-center gap-3 transition hover:border-brand">
          <SettingsIcon size={18} className="text-brand" />
          <span className="font-semibold">Settings</span>
        </Link>
      </section>

      {/* Recent support */}
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent support</h2>
          <Link to="/transactions" className="text-sm font-semibold text-brand">
            See all
          </Link>
        </div>
        <div className="space-y-3">
          {recentSupport.map((item) => (
            <div key={item.id} className="card flex gap-4 !p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Heart size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{item.name}</p>
                  <p className="font-bold text-brand">{formatNaira(item.amount)}</p>
                </div>
                {item.message && <p className="mt-1 text-sm text-muted">"{item.message}"</p>}
                <p className="mt-1 text-xs text-muted">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
