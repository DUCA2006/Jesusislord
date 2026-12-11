import { useState } from "react";
import { Compass, Search } from "lucide-react";
import { Link } from "react-router-dom";
import PublicHeader from "../components/PublicHeader.jsx";
import AppLayout from "../components/AppLayout.jsx";
import PageHeader from "../components/PageHeader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { categories, creators } from "../data/creators.js";

function CreatorGrid({ query, category }) {
  const results = creators.filter((creator) => {
    const matchesCategory = category === "All" || creator.category === category;
    const needle = query.trim().toLowerCase();
    const matchesQuery =
      !needle ||
      creator.displayName.toLowerCase().includes(needle) ||
      creator.username.toLowerCase().includes(needle) ||
      creator.bio.toLowerCase().includes(needle);
    return matchesCategory && matchesQuery;
  });

  if (results.length === 0) {
    return (
      <EmptyState
        icon={Compass}
        title="No creators found"
        text="Try a different search or category."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {results.map((creator) => (
        <Link
          key={creator.username}
          to={`/${creator.username}`}
          className="card transition hover:border-brand"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
              {creator.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold">{creator.displayName}</p>
              <p className="text-sm text-muted">{creator.category}</p>
            </div>
            {creator.isNew && (
              <span className="ml-auto shrink-0 rounded-pill bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                New
              </span>
            )}
          </div>
          <p className="mt-4 line-clamp-2 text-sm text-muted">{creator.bio}</p>
          <p className="mt-4 text-sm font-semibold text-brand">
            {creator.supporters} supporters
          </p>
        </Link>
      ))}
    </div>
  );
}

export default function Discover() {
  const { signedIn } = useAuth();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filters = (
    <>
      <div className="relative">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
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
        <PageHeader title="Discover" subtitle="Find people worth supporting." showBack={false} />
        {filters}
        <div className="mt-6">
          <CreatorGrid query={query} category={category} />
        </div>
      </AppLayout>
    );
  }

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="text-3xl font-bold tracking-tight">Discover creators</h1>
        <p className="mt-2 text-muted">Find people worth supporting.</p>
        <div className="mt-6 max-w-xl">{filters}</div>
        <div className="mt-8">
          <CreatorGrid query={query} category={category} />
        </div>
      </main>
    </div>
  );
}
