import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import { ArrowLeft, Coffee, Share2, Sparkles } from "lucide-react";

import { supabase } from "../lib/supabase.js";

import { suggestedAmounts } from "../data/creators.js";

import { useToast } from "../context/ToastContext.jsx";

const formatNaira = (amount) =>

new Intl.NumberFormat("en-NG", {

style: "currency",
currency: "NGN",
maximumFractionDigits: 0,

}).format(amount);

export default function CreatorProfile() {

const { username } = useParams();

const { showToast } = useToast();

const [creator, setCreator] = useState(null);

const [loading, setLoading] = useState(true);

const [notFound, setNotFound] = useState(false);

useEffect(() => {

let active = true;
async function fetchCreator() {
  setLoading(true);
  setNotFound(false);
  setCreator(null);
  const { data, error } = await supabase
    .from("creators")
    .select("*")
    .eq("username", username.toLowerCase())
    .eq("onboarded", true)
    .maybeSingle();
  if (!active) return;
  if (error) {
    console.error("Creator loading failed:", error);
    setLoading(false);
    return;
  }
  if (!data) {
    setNotFound(true);
    setLoading(false);
    return;
  }
  const initials = (data.display_name || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
  setCreator({
    id: data.id,
    displayName: data.display_name || "Creator",
    username: data.username,
    bio: data.bio || "",
    category: data.category || "",
    avatar: data.avatar_url || "",
    instagram: data.instagram || "",
    x: data.x || "",
    youtube: data.youtube || "",
    website: data.website || "",
    initials: initials || "?",
  });
  setLoading(false);
}
if (username) {
  fetchCreator();
}
return () => {
  active = false;
};

}, [username]);

const handleShare = async () => {

const url = window.location.href;
try {
  if (navigator.share) {
    await navigator.share({
      title: `Support ${creator.displayName} on doMeSmallThing`,
      url,
    });
  } else {
    await navigator.clipboard.writeText(url);
    showToast("Profile link copied");
  }
} catch {
  // User cancelled sharing.
}

};

if (loading) {

return (
  <main className="min-h-screen bg-[#0E100F] px-5 py-10 text-[#F7F7F2]">
    <div className="mx-auto flex min-h-[85vh] w-full max-w-md flex-col">
      <div className="flex items-center justify-center gap-3 pt-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#05E177]/10 ring-1 ring-[#05E177]/20">
          <Sparkles size={23} className="text-[#05E177]" />
        </div>
        <span className="text-lg font-bold tracking-tight">
          doMe<span className="text-[#05E177]">SmallThing</span>
        </span>
      </div>
      <div className="mt-16 flex flex-col items-center text-center">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-[#262B28]" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#05E177] border-r-[#05E177]" />
          <Sparkles size={23} className="text-[#05E177]" />
        </div>
        <h2 className="mt-6 text-lg font-semibold">
          Getting things ready...
        </h2>
        <p className="mt-2 text-sm text-[#9AA39C]">
          Preparing this creator's little corner of the internet.
        </p>
      </div>
      <div className="mt-14 animate-pulse">
        <div className="flex flex-col items-center">
          <div className="h-24 w-24 rounded-full bg-[#202622]" />
          <div className="mt-6 h-3 w-24 rounded-full bg-[#202622]" />
          <div className="mt-4 h-6 w-44 rounded-full bg-[#202622]" />
          <div className="mt-3 h-3 w-32 rounded-full bg-[#202622]" />
          <div className="mt-7 h-3 w-64 max-w-full rounded-full bg-[#202622]" />
          <div className="mt-3 h-3 w-48 rounded-full bg-[#202622]" />
        </div>
        <div className="mt-12 rounded-2xl border border-[#262B28] bg-[#161917] p-5">
          <div className="h-4 w-28 rounded-full bg-[#202622]" />
          <div className="mt-3 h-3 w-full rounded-full bg-[#202622]" />
          <div className="mt-2 h-3 w-3/4 rounded-full bg-[#202622]" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="h-12 rounded-xl bg-[#202622]" />
            <div className="h-12 rounded-xl bg-[#202622]" />
            <div className="h-12 rounded-xl bg-[#202622]" />
            <div className="h-12 rounded-xl bg-[#202622]" />
          </div>
        </div>
      </div>
      <div className="mt-auto pt-12 text-center">
        <p className="text-xs text-[#68736B]">
          Small Support. Big Impact.
        </p>
      </div>
    </div>
  </main>
);

}

if (notFound) {

return (
  <main className="min-h-screen bg-[#0E100F] px-5 py-16 text-[#F7F7F2]">
    <div className="mx-auto max-w-md rounded-2xl border border-[#262B28] bg-[#161917] p-6 text-center">
      <h1 className="text-xl font-semibold">
        Creator not found
      </h1>
      <p className="mt-2 text-sm text-[#9AA39C]">
        This creator page doesn't exist or is not yet published.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#05E177] px-5 py-3 text-sm font-semibold text-[#0E100F]"
      >
        <ArrowLeft size={16} />
        Back to home
      </Link>
    </div>
  </main>
);

}

if (!creator) {

return (
  <main className="flex min-h-screen items-center justify-center bg-[#0E100F] px-5 text-[#F7F7F2]">
    <p className="text-sm text-[#9AA39C]">
      We couldn't load this creator page. Please try again.
    </p>
  </main>
);

}

return (

<main className="min-h-screen bg-[#0E100F] text-[#F7F7F2]">
  <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-32 pt-6">
    <header className="flex items-center justify-between">
      <Link
        to="/"
        aria-label="Back to home"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#262B28] bg-[#161917] text-[#9AA39C] transition hover:text-[#F7F7F2]"
      >
        <ArrowLeft size={18} />
      </Link>
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share profile"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#262B28] bg-[#161917] text-[#9AA39C] transition hover:text-[#F7F7F2]"
      >
        <Share2 size={18} />
      </button>
    </header>
    <section className="mt-10 flex flex-col items-center text-center">
      <div className="relative">
        {creator.avatar ? (
          <img
            src={creator.avatar}
            alt={creator.displayName}
            className="h-28 w-28 rounded-full border border-[#262B28] object-cover"
          />
        ) : (
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#262B28] bg-[#161917] text-3xl font-semibold text-[#05E177]">
            {creator.initials}
          </div>
        )}
        <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#0E100F] bg-[#05E177] text-[#0E100F]">
          <Sparkles size={16} />
        </span>
      </div>
      <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-[#05E177]">
        {creator.category}
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        {creator.displayName}
      </h1>
      <p className="mt-1 text-sm text-[#9AA39C]">
        @{creator.username}
      </p>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9AA39C]">
        {creator.bio}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm text-[#05E177]">
        {creator.instagram && (
          <a
            href={`https://instagram.com/${creator.instagram}`}
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        )}
        {creator.x && (
          <a
            href={`https://x.com/${creator.x}`}
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
        )}
        {creator.youtube && (
          <a
            href={`https://youtube.com/${creator.youtube}`}
            target="_blank"
            rel="noreferrer"
          >
            YouTube
          </a>
        )}
        {creator.website && (
          <a
            href={
              creator.website.startsWith("http")
                ? creator.website
                : `https://${creator.website}`
            }
            target="_blank"
            rel="noreferrer"
          >
            Website
          </a>
        )}
      </div>
    </section>
    <section className="mt-10 rounded-2xl border border-[#262B28] bg-[#161917] p-5">
      <h2 className="text-sm font-semibold">
        Show some love
      </h2>
      <p className="mt-1 text-sm text-[#9AA39C]">
        Small support helps creators keep going. Choose an amount and send a thank-you note.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {suggestedAmounts.map((amount) => (
          <Link
            key={amount}
            to={`/${creator.username}/support?amount=${amount}`}
            className="rounded-xl border border-[#262B28] bg-[#0E100F] py-3 text-center text-sm font-semibold transition hover:border-[#05E177]"
          >
            {formatNaira(amount)}
          </Link>
        ))}
      </div>
    </section>
  </div>
  <div className="fixed inset-x-0 bottom-0 border-t border-[#262B28] bg-[#0E100F]/95 px-5 pb-[max(env(safe-area-inset-bottom),1rem)] pt-4 backdrop-blur">
    <div className="mx-auto max-w-md">
      <Link
        to={`/${creator.username}/support`}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#05E177] px-6 py-4 text-base font-semibold text-[#0E100F] transition hover:brightness-110"
      >
        <Coffee size={18} />
        Support {creator.displayName}
      </Link>
    </div>
  </div>
</main>

);

}
