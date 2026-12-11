import { Heart, Wallet } from "lucide-react";

import AppLayout from "../components/AppLayout.jsx";

import PageHeader from "../components/PageHeader.jsx";

import EmptyState from "../components/EmptyState.jsx";

import { formatNaira } from "../utils/format.js";

export default function Transactions() {
  
  return (
    
    <AppLayout>

      <PageHeader

        title="Activity"

        subtitle="Every support you have received."

        showBack={false}

      />

      <section className="card flex items-center gap-4 border-brand/40">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">

          <Wallet size={22} />

        </div>

        <div>

          <p className="text-sm text-muted">Total received</p>

          <p className="text-2xl font-bold">{formatNaira(0)}</p>

        </div>

      </section>

      <section className="mt-6">

        <EmptyState

          icon={Heart}

          title="No support yet"

          text="Your successful support payments will appear here."

        />

      </section>

    </AppLayout>
    
  );
  
}