import { useEffect, useState } from "react";
import { Compass, Search, Users } from "lucide-react";
import { Link } from "react-router-dom";
import PublicHeader from "../components/PublicHeader.jsx";
import AppLayout from "../components/AppLayout.jsx";
import PageHeader from "../components/PageHeader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { categories } from "../data/creators.js";
import { supabase } from "../lib/supabase.js";

function getInitials(name) {
  return (name || "Creator")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function CreatorGrid({ creators, query, category, loading, error }) {
  const needle = query.trim().toLowerCase();

  const results = creators.filter((creator) => {
    const matchesCategory =
      category === "All" || creator.category === category;

    const matchesQuery =
      !needle ||
      creator.display_name?.toLowerCase().includes(needle) ||
      creator.username?.toLowerCase().includes(needle) ||
      creator.bio?.toLowerCase().includes(needle);

    return matchesCategory && matchesQuery;
  });

  if (loading) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-brand border-t-transparent" />
        <p className="mt-4 text-sm text-muted">Finding creators...</p>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={Compass}
        title="Couldn't load creators"
        text={error}
      />
    );
  }

  if (results.length === 0) {
    return (
      <EmptyState
        icon={Compass}
        title={needle || category !== "All" ? "No creators found" : "No creators yet"}
        text={
          needle || category !== "All"
            ? "Try a different search or category."
            : "Creators will appear here when they publish their pages."
        }
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {results.map((creator) => (
        <Link
          key={creator.id}
          to={`/${creator.username}`}
          className="card transition hover:border-brand"
        >
          <div className="flex items-center gap-3">
            {creator.avatar_url ? (
              <img
                src={creator.avatar_url}
                alt={creator.display_name}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
                {getInitials(creator.display_name)}
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate font-semibold">
                {creator.display_name}
              </p>
              <p className="text-sm text-muted">
                @{creator.username}
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs font-medium text-brand">
            {creator.category || "Creator"}
          </p>

          <p className="mt-2 line-clamp-2 text-sm text-muted">
            {creator.bio || "This creator is building something special."}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs text-muted">
              <Users size={14} />
              Creator page
            </span>

            <span className="text-sm font-semibold text-brand">
              View page →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Discover() {
  const { signedIn } = useAuth();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCreators() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("creators")
        .select(
          "id, display_name, username, bio, category, avatar_url, created_at"
        )
        .eq("onboarded", true)
        .order("created_at", { ascending: false });

      if (!active) return;

      if (error) {
        console.error("Discover loading error:", error);
        setError(
          "We couldn't access creator profiles. Please try again shortly."
        );
        setCreators([]);
      } else {
        setCreators(data || []);
      }

      setLoading(false);
    }

    loadCreators();

    return () => {
      active = false;
    };
  }, []);

  const filters = (
    <>
      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search creators"
          aria-label="Search creators"
          className="input-field !pl-11"
        />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {["All", ...categories].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`shrink-0 rounded-pill px-4 py-2 text-sm font-medium transition ${
              category === item
                ? "bg-brand text-ink"
                : "border border-ink-border bg-ink-surface text-muted hover:text-paper"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );

  if (signedIn) {
    return (
      <AppLayout>
        <PageHeader
          title="Discover"
          subtitle="Find people worth supporting."
          showBack={false}
        />

        {filters}

        <div className="mt-6">
          <CreatorGrid
            creators={creators}
            query={query}
            category={category}
            loading={loading}
            error={error}
          />
        </div>
      </AppLayout>
    );
  }

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />

      <main className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="text-3xl font-bold tracking-tight">
          Discover creators
        </h1>

        <p className="mt-2 text-muted">
          Find people worth supporting.
        </p>

        <div className="mt-6 max-w-xl">
          {filters}
        </div>

        <div className="mt-8">
          <CreatorGrid
            creators={creators}
            query={query}
            category={category}
            loading={loading}
            error={error}
          />
        </div>
      </main>
    </div>
  );
}
