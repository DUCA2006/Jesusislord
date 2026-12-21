import { useEffect, useState } from "react";

import { Heart, Wallet } from "lucide-react";

import AppLayout from "../components/AppLayout.jsx";

import PageHeader from "../components/PageHeader.jsx";

import EmptyState from "../components/EmptyState.jsx";

import { formatNaira } from "../utils/format.js";

import { supabase } from "../lib/supabase.js";

import { useAuth } from "../context/AuthContext.jsx";

import { useToast } from "../context/ToastContext.jsx";

export default function Transactions() {
const { profile } = useAuth();

const { showToast } = useToast();

const [transactions, setTransactions] = useState([]);

const [totalReceived, setTotalReceived] = useState(0);

const [loading, setLoading] = useState(true);

useEffect(() => {
if (profile?.id) {
loadTransactions();
}
}, [profile?.id]);

async function loadTransactions() {
setLoading(true);

try {
  const { data, error } = await supabase
    .from("support_transactions")
    .select(
      "id, supporter_name, is_anonymous, message, amount_kobo, creator_amount_kobo, created_at"
    )
    .eq("creator_id", profile.id)
    .eq("payment_status", "successful")
    .order("created_at", { ascending: false });
  if (error) throw error;
  const records = data || [];
  setTransactions(records);
  const total = records.reduce(
    (sum, item) => sum + Number(item.creator_amount_kobo || 0),
    0
  );
  setTotalReceived(total);
} catch (error) {
  console.error("Activity loading failed:", error);
  showToast("Could not load your support activity");
} finally {
  setLoading(false);
}

}

return (
<AppLayout>
  <PageHeader title="Transactions" />
  <section className="card flex items-center gap-4 border-brand/40">
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
      <Wallet size={22} />
    </div>
    <div>
      <p className="text-sm text-muted">Total received</p>
      <p className="text-2xl font-bold">
        {loading ? "Loading..." : formatNaira(totalReceived / 100)}
      </p>
    </div>
  </section>
  <section className="mt-6">
    {loading ? (
      <div className="card animate-pulse">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="mt-3 h-3 w-48 rounded bg-white/10" />
        <div className="mt-4 h-3 w-24 rounded bg-white/10" />
      </div>
    ) : transactions.length === 0 ? (
      <EmptyState
        icon={Heart}
        title="No support yet"
        text="Your successful support payments will appear here."
      />
    ) : (
      <div className="space-y-3">
        {transactions.map((item) => (
          <div
            key={item.id}
            className="card flex items-start gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/15">
              <Heart size={18} className="text-brand" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">
                    {item.is_anonymous
                      ? "Anonymous supporter"
                      : item.supporter_name || "Someone"}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {item.created_at
                      ? new Date(item.created_at).toLocaleString()
                      : ""}
                  </p>
                </div>
                <p className="shrink-0 font-bold text-brand">
                  +{formatNaira(Number(item.creator_amount_kobo || 0) / 100)}
                </p>
              </div>
              {item.message && (
                <p className="mt-2 break-words text-sm text-muted">
                  "{item.message}"
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
</AppLayout>

);
}
