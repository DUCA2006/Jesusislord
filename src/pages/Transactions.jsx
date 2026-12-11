import { Heart, Wallet } from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import PageHeader from "../components/PageHeader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { recentSupport } from "../data/creators.js";
import { formatNaira } from "../utils/format.js";

export default function Transactions() {
  const total = recentSupport.reduce((sum, item) => sum + item.amount, 0);

  return (
    <AppLayout>
      <PageHeader title="Activity" subtitle="Every support you have received." showBack={false} />

      <section className="card flex items-center gap-4 border-brand/40">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <Wallet size={22} />
        </div>
        <div>
          <p className="text-sm text-muted">Total received</p>
          <p className="text-2xl font-bold">{formatNaira(total)}</p>
        </div>
      </section>

      <section className="mt-6 space-y-3">
        {recentSupport.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="No support yet"
            text="Share your page link so supporters can find you."
          />
        ) : (
          recentSupport.map((item) => (
            <div key={item.id} className="card flex gap-4 !p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Heart size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{item.name}</p>
                  <p className="font-bold text-brand">{formatNaira(item.amount)}</p>
                </div>
                {item.message && <p className="mt-1 text-sm text-muted">"{item.message}"</p>}
                <p className="mt-1 text-xs text-muted">{item.time}</p>
              </div>
            </div>
          ))
        )}
      </section>

      <p className="mt-6 text-center text-xs text-muted">
        Sample data. Real transactions will appear here once payments are connected.
      </p>
    </AppLayout>
  );
}
