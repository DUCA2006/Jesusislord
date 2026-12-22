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
    <div className="min-h-screen">
      <PublicHeader />

      {/* Hero */}
      <section>
        <p>Built for Nigerian creators</p>
        <h1>Small Support. Big Impact.</h1>
        <p>
          Support the people you believe in. A little something can make a big difference.
        </p>
        <div>
          <Link to="/signup">Get started</Link>
          <Link to="/discover">Discover creators</Link>
        </div>
      </section>

      {/* Generic platform preview */}
      <section>
        <div className="flex items-center gap-2">
          <Logo />
          <h2>Creator page</h2>
        </div>
        <h3>Your own support page</h3>
        <p>
          Create your personal page, share your link and let people support what you do.
        </p>

        <div>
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

        <button type="button">
          <Heart className="inline h-4 w-4 mr-1" />
          Support a creator
        </button>
      </section>

      {/* How it works */}
      <section>
        <h2>How it works</h2>
        <p>Three simple steps. No technical knowledge needed.</p>
        <div>
          {steps.map((step, index) => (
            <div key={step.title}>
              <span>{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Creator community */}
      <section>
        <h2>Our creator community</h2>
        <p>A space for people doing meaningful things.</p>
        <p>
          {creatorCount === null
            ? "Growing together"
            : `${creatorCount.toLocaleString()} ${creatorCount === 1 ? "creator" : "creators"} and counting`}
        </p>
        <p>
          Every creator has something worth sharing. Join the community, create your page and let people support what you do.
        </p>
        <Link to="/signup">
          Create your page <ArrowRight className="inline h-4 w-4" />
        </Link>
      </section>

      {/* Features */}
      <section>
        <h2>Features</h2>
        <p>Everything you need, nothing you don&apos;t.</p>
        <div>
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon className="h-5 w-5" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section>
        <h2>Why doMeSmallThing?</h2>
        <p>
          Many creators want to be supported but find the tools too complicated, too foreign or too expensive for everyday Nigerians. doMeSmallThing keeps everything simple, priced in naira and designed for the way people here actually pay and share.
        </p>
      </section>

      {/* FAQ */}
      <section>
        <h2>Frequently asked questions</h2>
        <div>
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3>
                {faq.q} <span>+</span>
              </h3>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section>
        <h2>Ready to receive your first support?</h2>
        <p>Create your page in about two minutes.</p>
        <Link to="/signup">Get started</Link>
      </section>

      {/* Footer */}
      <footer>
        <Link to="/discover">Discover</Link>
        <Link to="/help">Help</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <p>&copy; {new Date().getFullYear()} doMeSmallThing. Made in Nigeria.</p>
      </footer>
    </div>
  );
}
