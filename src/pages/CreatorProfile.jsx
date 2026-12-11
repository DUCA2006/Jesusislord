import { Link, useParams } from "react-router-dom";
import { Eye, Heart, Users } from "lucide-react";
import PublicHeader from "../components/PublicHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { creators, recentSupport } from "../data/creators.js";
import { formatNaira } from "../utils/format.js";

function socialLabel(key, value) {
  if (!value) return null;
  if (key === "website") return value;
  return `@${value}`;
}

export default function CreatorProfile() {
  const { username } = useParams();
  const { profile, signedIn } = useAuth();

  const isOwnPage =
    signedIn && profile.username && profile.username.toLowerCase() === (username || "").toLowerCase();

  const creator = isOwnPage
    ? {
        username: profile.username,
        displayName: profile.displayName,
        category: profile.category,
        bio: profile.bio || "This creator hasn't added a bio yet.",
        initials:
          profile.displayName
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((word) => word[0].toUpperCase())
            .join("") || "?",
        totalReceived: 285000,
        supporters: 146,
        profileViews: 3240,
        socials: profile.socials,
      }
    : (() => {
        const found = creators.find(
          (item) => item.username.toLowerCase() === (username || "").toLowerCase()
        );
        if (!found) return null;
        return { ...found, profileViews: 1240 };
      })();

  if (!creator) {
    return (
      <div className="min-h-dvh bg-ink text-paper">
        <PublicHeader />
        <main className="mx-auto flex max-w-md flex-col items-center px-5 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Not found</p>
          <h1 className="mt-3 text-3xl font-bold">No page for @{username}</h1>
          <p className="mt-3 text-muted">
            This link may be old or mistyped. Discover creators who are already receiving support.
          </p>
          <Link to="/discover" className="btn-primary mt-8">
            Discover creators
          </Link>
        </main>
      </div>
    );
  }

  const stats = [
    { label: "Received", value: formatNaira(creator.totalReceived), icon: Heart },
    { label: "Supporters", value: creator.supporters, icon: Users },
    { label: "Views", value: creator.profileViews.toLocaleString("en-NG"), icon: Eye },
  ];

  const socialEntries = Object.entries(creator.socials || {}).filter(([, value]) => value);

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto max-w-xl px-5 py-10">
        <section className="card text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-xl font-bold text-ink">
            {creator.initials}
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">{creator.displayName}</h1>
          <p className="mt-1 text-sm text-muted">
            @{creator.username} · {creator.category}
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">{creator.bio}</p>
          {isOwnPage ? (
            <Link to="/dashboard" className="btn-secondary mt-6 w-full text-sm">
              This is your page — open dashboard
            </Link>
          ) : (
            <Link to={`/${creator.username}/support`} className="btn-primary mt-6 w-full">
              <Heart size={18} />
              Support {creator.displayName.split(" ")[0]}
            </Link>
          )}
        </section>

        <section className="mt-4 grid grid-cols-3 gap-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="card !p-4 text-center">
              <Icon size={18} className="mx-auto text-brand" />
              <p className="mt-2 text-base font-bold leading-tight">{value}</p>
              <p className="mt-1 text-xs text-muted">{label}</p>
            </div>
          ))}
        </section>

        {socialEntries.length > 0 && (
          <section className="card mt-4">
            <h2 className="font-semibold">Find {creator.displayName.split(" ")[0]} elsewhere</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {socialEntries.map(([key, value]) => (
                <span
                  key={key}
                  className="rounded-pill border border-ink-border bg-ink px-3 py-1.5 text-sm text-muted"
                >
                  {socialLabel(key, value)}
                </span>
              ))}
            </div>
          </section>
        )}

        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Recent support</h2>
          <div className="space-y-3">
            {recentSupport.slice(0, 3).map((item) => (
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
      </main>
    </div>
  );
}
