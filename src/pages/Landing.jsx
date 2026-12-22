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
  const [selectedAmount, setSelectedAmount] = useState(null);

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
    <div className="min-h-screen bg-ink">
      <PublicHeader />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold text-brand">Built for Nigerian creators</p>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Small Support. Big Impact.</h1>
        <p className="mt-4 max-w-xl text-lg">
          Support the people you believe in. A little something can make a big difference.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3 font-semibold text-white"
          >
            Get started
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/discover"
            className="rounded-2xl border border-ink-border px-6 py-3 font-semibold"
          >
            Discover creators
          </Link>
        </div>

        {/* Generic platform preview */}
        <div className="mt-12 max-w-sm rounded-3xl border border-ink-border p-6">
          <p className="text-xs uppercase tracking-wide text-brand">Creator page</p>
          <h2 className="mt-2 text-xl font-bold">Your own support page</h2>
          <p className="mt-2 text-sm">
            Create your personal page, share your link and let people support what you do.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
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
                      ? "border-brand bg-brand-soft text-brand"
                      : "border-ink-border bg-ink"
                  }`}
                >
                  {amount.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-brand py-3 font-semibold text-white"
          >
            <Heart size={16} />
            Support a creator
          </button>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">How it works</h2>
        <p className="mt-2">Three simple steps. No technical knowledge needed.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-3xl border border-ink-border p-6">
              <span className="text-sm font-bold text-brand">{index + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Creator community */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Our creator community</h2>
        <p className="mt-2">A space for people doing meaningful things.</p>
        <p className="mt-4 text-2xl font-bold text-brand">
          {creatorCount === null
            ? "Growing together"
            : `${creatorCount.toLocaleString()} ${creatorCount === 1 ? "creator" : "creators"} and counting`}
        </p>
        <p className="mt-2 max-w-xl">
          Every creator has something worth sharing. Join the community, create your page and let people support what you do.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-block rounded-2xl bg-brand px-6 py-3 font-semibold text-white"
        >
          Create your page
        </Link>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Features</h2>
        <p className="mt-2">Everything you need, nothing you don’t.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-ink-border p-6">
              <Icon size={24} className="text-brand" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Why doMeSmallThing?</h2>
        <p className="mt-4 max-w-2xl">
          Many creators want to be supported but find the tools too complicated, too foreign or too expensive for everyday Nigerians. doMeSmallThing keeps everything simple, priced in naira and designed for the way people here actually pay and share.
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-3xl font-bold">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="rounded-2xl border border-ink-border p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {faq.q}
                <span>+</span>
              </summary>
              <p className="mt-3 text-sm">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-3xl font-bold">Ready to receive your first support?</h2>
        <p className="mt-2">Create your page in about two minutes.</p>
        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3 font-semibold text-white"
        >
          Get started
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm">
          <Logo />
          <nav className="flex gap-4">
            <Link to="/discover">Discover</Link>
            <Link to="/help">Help</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
          <p>© {new Date().getFullYear()} doMeSmallThing. Made in Nigeria.</p>
        </div>
      </footer>
    </div>
  );
}
