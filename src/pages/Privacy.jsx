import PublicHeader from "../components/PublicHeader.jsx";

const sections = [
  {
    title: "What we collect",
    body: "When you create a page we store your name, username, bio, category and social links. When you sign in we store a basic account record so we can keep you logged in. Supporter payments are processed by licensed payment providers; we never store your full bank details.",
  },
  {
    title: "How we use it",
    body: "Your public profile details are shown on your public page so supporters can find and support you. We use account information to run the service, prevent fraud and contact you about important changes.",
  },
  {
    title: "What we share",
    body: "We share payment information only with the payment providers needed to process and settle support. We do not sell your personal information to anyone.",
  },
  {
    title: "Your choices",
    body: "You can edit your profile at any time from your dashboard, and you can ask us to delete your account by emailing domesmallthing2026@gmail.com. Supporters can choose to give anonymously on every payment.",
  },
  {
    title: "Contact",
    body: "Questions about this policy? Email domesmallthing2026@gmail.com and we aim to reply within one business day.",
  },
];

export default function Privacy() {
  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-3xl font-bold tracking-tight">Privacy policy</h1>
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
