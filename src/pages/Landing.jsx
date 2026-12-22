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
    <div>
      <PublicHeader />
      {/* Hero */}
      <section className="mx-auto grid max-w-5xl gap-10 px-5 pb-16 pt-14 md:grid-cols-2 md:items-center md:pt-24">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-pill border border-brand/30 bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand">
            <Heart size={14} />
            {creatorCount === null
              ? "Growing creator community"
              : creatorCount === 0
                ? "Be among our first creators"
                : `Loved by ${creatorCount.toLocaleString()} ${creatorCount === 1 ? "creator" : "creators"}`}
          </div>
          <br />
          <span className="inline-flex items-center gap-2 rounded-pill border border-ink-border bg-ink-surface px-3 py-1.5 text-xs font-medium text-muted">
            <Heart size={14} className="text-brand" />
            Made for Nigerian creators
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Small Support. <span className="text-brand">Big Impact.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Support the people you believe in. A little something can make a big difference.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/signin" className="btn-primary">
              Get started
              <ArrowRight size={18} />
            </Link>
            <Link to="/discover" className="btn-secondary">
              Discover creators
            </Link>
          </div>
        </div>
        {/* Generic platform preview */}
        <div className="card mx-auto w-full max-w-sm p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Heart size={25} />
            </div>
            <div>
              <p className="font-semibold">Creator page</p>
              <p className="text-sm text-muted">Your own support page</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Create your personal page, share your link and let people support what you do.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2">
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
          <Link
            to="/discover"
            className="mt-4 block w-full rounded-full border border-brand/40 bg-brand-soft py-3 text-center text-sm font-semibold text-brand transition hover:bg-brand/20"
          >
            Support a creator
          </Link>
        </div>
      </section>
      {/* How it works */}
      <section id="how" className="border-t border-ink-border">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
          <p className="mt-2 text-muted">
            Three simple steps. No technical knowledge needed.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="card">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Creator community */}
      <section className="border-t border-ink-border">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Our creator community
            </h2>
            <p className="mt-2 text-muted">
              A space for people doing meaningful things.
            </p>
          </div>
          <div className="card mx-auto mt-10 max-w-xl py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Users size={25} />
            </div>
            <h3 className="mt-5 text-2xl font-bold">
              {creatorCount === null
                ? "Growing together"
                : `${creatorCount.toLocaleString()} ${creatorCount === 1 ? "creator" : "creators"} and counting`}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Every creator has something worth sharing. Join the community, create your page and let people support what you do.
            </p>
            <Link to="/signin" className="btn-primary mt-6">
              Create your page
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="border-t border-ink-border">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-3xl font-bold tracking-tight">Features</h2>
          <p className="mt-2 text-muted">
            Everything you need, nothing you don't.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Why */}
      <section className="border-t border-ink-border">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Why doMeSmallThing?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Many creators want to be supported but find the tools too complicated, too foreign or too expensive for everyday Nigerians. doMeSmallThing keeps everything simple, priced in naira and designed for the way people here actually pay and share.
          </p>
        </div>
      </section>
      {/* FAQ */}
      <section id="faq" className="border-t border-ink-border">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="card group cursor-pointer">
                <summary className="flex list-none items-center justify-between font-semibold">
                  {faq.q}
                  <span className="ml-4 text-brand transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* Final call to action */}
      <section className="border-t border-ink-border">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to receive your first support?
          </h2>
          <p className="mt-3 text-muted">
            Create your page in about two minutes.
          </p>
          <Link to="/signin" className="btn-primary mt-8">
            Get started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t border-ink-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo size={32} showWordmark showTagline />
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <Link to="/discover" className="hover:text-paper">Discover</Link>
            <Link to="/help" className="hover:text-paper">Help</Link>
            <Link to="/privacy" className="hover:text-paper">Privacy</Link>
            <Link to="/terms" className="hover:text-paper">Terms</Link>
          </nav>
        </div>
        <p className="pb-8 text-center text-xs text-muted">
          © {new Date().getFullYear()} doMeSmallThing. Made in Nigeria.
        </p>
      </footer>
    </div>
  );
}