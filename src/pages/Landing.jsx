import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import PublicHeader from "../components/PublicHeader.jsx";
import Logo from "../components/Logo.jsx";
import { supabase } from "../lib/supabase.js";

const steps = [
  {
    title: "Create your page",
    text: "Sign in with Google, add your name, photo and a short bio. It takes about two minutes.",
  },
  {
    title: "Share your link",
    text: "Put your doMeSmallThing link in your bio, videos, newsletter or chats.",
  },
  {
    title: "Receive support",
    text: "Supporters choose an amount in naira, add a note if they like, and pay securely.",
  },
];

const features = [
  { icon: Zap, title: "Set up in minutes", text: "No long forms. Only the details your supporters actually need to see." },
  { icon: Smartphone, title: "Built for phones", text: "Everything works on mobile, so you can manage your page from anywhere." },
  { icon: Wallet, title: "Naira-first", text: "Amounts are shown in Nigerian Naira, with suggested amounts that feel natural." },
  { icon: ShieldCheck, title: "Secure payments", text: "Payments will be verified on the server to protect creators and supporters." },
  { icon: Users, title: "Supporter messages", text: "Supporters can leave a short note, and creators can read their messages." },
  { icon: Sparkles, title: "A page that looks premium", text: "A clean personal page you can share anywhere, with no clutter and no template feel." },
];

const faqs = [
  {
    q: "Who can use doMeSmallThing?",
    a: "Anyone who creates something or helps others: content creators, developers, writers, students, musicians, designers and small business owners.",
  },
  {
    q: "Do I need to pay to create a page?",
    a: "Creating your page is free. Any applicable platform fee will be clearly displayed before payment.",
  },
  {
    q: "How do I get paid?",
    a: "Creator payments will be processed through supported payment providers after payment integration is completed.",
  },
  {
    q: "Can supporters stay anonymous?",
    a: "Yes. Supporters will be able to choose whether to show their name or give anonymously.",
  },
  {
    q: "What if I need help?",
    a: "Visit the Help page or reach out through the contact details there.",
  },
];

export default function Landing() {
  const [creatorCount, setCreatorCount] = useState(null);
  const [selectedAmount, setSelectedAmount] = useState(1000);

  useEffect(() => {
    let active = true;
    async function loadCreatorCount() {
      const { count, error } = await supabase
        .from("creators")
        .select("id", { count: "exact", head: true })
        .eq("onboarded", true);
      if (!active) return;
      if (error) {
        console.error("Creator count error:", error);
        return;
      }
      setCreatorCount(count ?? 0);
    }
    loadCreatorCount();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#070b09] text-zinc-100 selection:bg-emerald-500/30">
      <PublicHeader />

      <main className="mx-auto max-w-5xl px-4 pb-16 pt-8 space-y-16">
        {/* Hero */}
        <section className="space-y-5">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            Built for Nigerian creators
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Small Support. Big Impact.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-zinc-400">
            Support the people you believe in. A little something can make a big difference.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
            >
              Get started
            </Link>
            <Link
              to="/discover"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-white/10"
            >
              Discover creators
            </Link>
          </div>
        </section>

        {/* Generic platform preview */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-7">
          <div className="flex items-center gap-2.5 text-sm text-zinc-300">
            <Logo />
            <span className="font-medium">Creator page</span>
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-white">Your own support page</h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            Create your personal page, share your link and let people support what you do.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {[
              { label: "₦500", value: 500 },
              { label: "₦1,000", value: 1000 },
              { label: "₦2,500", value: 2500 },
            ].map((amount) => {
              const isSelected = selectedAmount === amount.value;
              return (
                <button
                  key={amount.value}
                  type="button"
                  onClick={() => setSelectedAmount(amount.value)}
                  className={`rounded-2xl border py-3 text-center text-sm font-semibold transition ${
                    isSelected
                      ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                      : "border-white/10 bg-black/30 text-zinc-200 hover:border-white/25"
                  }`}
                >
                  {amount.label}
                </button>
              );
            })}
          </div>

          <Link
            to={`/discover?amount=${selectedAmount ?? ""}`}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
          >
            <Heart className="h-4 w-4" />
            Support a creator
          </Link>
        </section>

        {/* How it works */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-white">How it works</h2>
            <p className="mt-1 text-sm text-zinc-400">
              Three simple steps. No technical knowledge needed.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/15 text-xs font-bold text-emerald-300">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Creator community */}
        <section className="rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.06] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-white">Our creator community</h2>
          <p className="mt-1 text-sm text-zinc-300">A space for people doing meaningful things.</p>
          <p className="mt-4 text-3xl font-bold text-emerald-300">
            {creatorCount === null
              ? "Growing together"
              : `${creatorCount.toLocaleString()} ${creatorCount === 1 ? "creator" : "creators"} and counting`}
          </p>
          <p className="mt-2 max-w-xl text-sm text-zinc-300">
            Every creator has something worth sharing. Join the community, create your page and let people support what you do.
          </p>
          <Link
            to="/signup"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
          >
            Create your page <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {/* Features */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-white">Features</h2>
            <p className="mt-1 text-sm text-zinc-400">Everything you need, nothing you don&apos;t.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <Icon className="h-5 w-5 text-emerald-300" />
                <h3 className="mt-3 text-base font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-white">Why doMeSmallThing?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Many creators want to be supported but find the tools too complicated, too foreign or too expensive for everyday Nigerians. doMeSmallThing keeps everything simple, priced in naira and designed for the way people here actually pay and share.
          </p>
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-white">
                  <span>{faq.q}</span>
                  <span className="ml-4 text-emerald-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center sm:p-10">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Ready to receive your first support?
          </h2>
          <p className="mt-2 text-sm text-zinc-400">Create your page in about two minutes.</p>
          <Link
            to="/signup"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
          >
            Get started
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-zinc-400 sm:flex-row">
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/discover" className="hover:text-white">Discover</Link>
            <Link to="/help" className="hover:text-white">Help</Link>
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </div>
          <p>&copy; {new Date().getFullYear()} doMeSmallThing. Made in Nigeria.</p>
        </div>
      </footer>
    </div>
  );
}
