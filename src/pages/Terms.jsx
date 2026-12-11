import PublicHeader from "../components/PublicHeader.jsx";

const sections = [
  {
    title: "Using doMeSmallThing",
    body: "You must provide accurate information when creating a page, and you are responsible for keeping your account secure. You may not use the service for anything unlawful, misleading or harmful to others.",
  },
  {
    title: "Support and fees",
    body: "Creating a page is free. A 5% platform fee is deducted from each support before settlement. Payment providers may apply their own processing charges, which are shown before a supporter pays.",
  },
  {
    title: "Payouts",
    body: "Support is settled to your bank account after verification by our payment providers. Settlement times depend on the provider and your bank.",
  },
  {
    title: "Content",
    body: "You own what you publish on your page. By publishing it you give us permission to display it as part of the service. We may remove content that breaks these terms or the law.",
  },
  {
    title: "Changes",
    body: "We may update these terms as the service grows. If a change matters to you, we will tell you first. Continued use of the service after a change means you accept the new terms.",
  },
];

export default function Terms() {
  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-3xl font-bold tracking-tight">Terms of service</h1>
        <p className="mt-2 text-muted">Last updated: {new Date().getFullYear()}.</p>
        <div className="mt-8 space-y-4">
          {sections.map((section) => (
            <section key={section.title} className="card">
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
