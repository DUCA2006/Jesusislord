import { Link } from "react-router-dom";
import PublicHeader from "../components/PublicHeader.jsx";

const topics = [
  {
    q: "How do I create a page?",
    a: "Sign in, add your name, username, category and a short bio. Your public page is ready the moment you finish onboarding.",
  },
  {
    q: "How do supporters pay me?",
    a: "Supporters open your page, choose an amount in naira and pay through our payment providers. Funds are settled to your bank account after verification.",
  },
  {
    q: "What does doMeSmallThing charge?",
    a: "Creating a page is free. A 5% platform fee is taken from each support and shown clearly before anyone pays.",
  },
  {
    q: "Can supporters stay anonymous?",
    a: "Yes. Supporters can show their name or give anonymously — the choice is always theirs.",
  },
  {
    q: "How do I change my page details?",
    a: "Sign in and open Edit profile from your dashboard or Settings. Changes appear on your public page right away.",
  },
  {
    q: "I need help with something else.",
    a: "Send us a message at support@domesmallthing.app and we aim to reply within one business day.",
  },
];

export default function Help() {
  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-3xl font-bold tracking-tight">Help</h1>
        <p className="mt-2 text-muted">Answers to the questions we hear most.</p>
        <div className="mt-8 space-y-3">
          {topics.map((topic) => (
            <details key={topic.q} className="card group cursor-pointer">
              <summary className="flex list-none items-center justify-between font-semibold">
                {topic.q}
                <span className="ml-4 text-brand transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{topic.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Still stuck?{" "}
          <Link to="/" className="font-semibold text-brand">
            Back to home
          </Link>{" "}
          or email domesmallthing2026@gmail.com.
        </p>
      </main>
    </div>
  );
}
