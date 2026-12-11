import BottomNav from "./BottomNav.jsx";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-dvh bg-ink">
      <main className="mx-auto max-w-xl px-5 pb-32 pt-6">{children}</main>
      <BottomNav />
    </div>
  );
}
