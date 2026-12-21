import { useEffect, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import PublicHeader from "../components/PublicHeader.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { suggestedAmounts } from "../data/creators.js";
import { formatNaira } from "../utils/format.js";
import { supabase } from "../lib/supabase.js";

const PLATFORM_FEE_RATE = 0.05;

export default function SupportFlow() {
const { username } = useParams();
const [searchParams] = useSearchParams();
const { showToast } = useToast();

const [creator, setCreator] = useState(null);
const [loadingCreator, setLoadingCreator] = useState(true);
const [processing, setProcessing] = useState(false);

useEffect(() => {
let active = true;

async function fetchCreator() {
  setLoadingCreator(true);
  
  const { data, error } = await supabase
    .from("creators")
    .select("id, display_name, username, category")
    .eq("username", username.toLowerCase())
    .eq("onboarded", true)
    .maybeSingle();
  
  if (!active) return;
  
  if (error) {
    console.error("Creator loading failed:", error);
    showToast("Could not load creator");
    setLoadingCreator(false);
    return;
  }
  
  if (!data) {
    setCreator(null);
    setLoadingCreator(false);
    return;
  }
  
  setCreator({
    id: data.id,
    displayName: data.display_name || "Creator",
    username: data.username,
    category: data.category || "",
  });
  
  setLoadingCreator(false);
}
if (username) {
  fetchCreator();
}
return () => {
  active = false;
};

}, [username]);

// Read an amount passed from the profile page, e.g. ?amount=2500
const requested = Number(searchParams.get("amount")) || 0;
const isPreset = suggestedAmounts.includes(requested);

const [amount, setAmount] = useState(
isPreset ? requested : suggestedAmounts[1]
);

const [customAmount, setCustomAmount] = useState(
requested && !isPreset ? String(requested) : ""
);

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");
const [anonymous, setAnonymous] = useState(false);

if (loadingCreator) {
return (
    <main className="mx-auto max-w-xl px-5 py-10">
      <div className="flex flex-col items-center pt-8 text-center">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-ink-border" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brand border-r-brand" />
          <Sparkles size={23} className="text-brand" />
        </div>
        <h2 className="mt-6 text-lg font-semibold">
          Preparing your support...
        </h2>
        <p className="mt-2 max-w-xs text-sm text-muted">
          We're getting everything ready so you can show some love.
        </p>
      </div>
      <div className="mt-12 animate-pulse">
        <div className="mb-7">
          <div className="h-6 w-48 rounded-lg bg-ink-border" />
          <div className="mt-3 h-3 w-64 max-w-full rounded-lg bg-ink-border" />
        </div>
        <div className="rounded-2xl border border-ink-border bg-ink-card p-5">
          <div className="h-4 w-36 rounded-lg bg-ink-border" />
          <div className="mt-5 grid grid-cols-4 gap-2">
            <div className="h-12 rounded-2xl bg-ink-border" />
            <div className="h-12 rounded-2xl bg-ink-border" />
            <div className="h-12 rounded-2xl bg-ink-border" />
            <div className="h-12 rounded-2xl bg-ink-border" />
          </div>
          <div className="mt-4 h-12 rounded-xl bg-ink-border" />
          <div className="mt-8 h-4 w-32 rounded-lg bg-ink-border" />
          <div className="mt-3 h-12 rounded-xl bg-ink-border" />
          <div className="mt-7 h-4 w-36 rounded-lg bg-ink-border" />
          <div className="mt-3 h-12 rounded-xl bg-ink-border" />
          <div className="mt-7 h-4 w-28 rounded-lg bg-ink-border" />
          <div className="mt-3 h-20 rounded-xl bg-ink-border" />
          <div className="mt-7 h-14 rounded-full bg-ink-border" />
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-muted">
        Small Support. Big Impact.
      </p>
    </main>
);
}

if (!creator) {
return <Navigate to="/discover" replace />;
}

const parsedCustom = parseInt(customAmount.replace(/[^0-9]/g, ""), 10);
const effectiveAmount = customAmount.trim() ? parsedCustom || 0 : amount;
const fee = Math.round(effectiveAmount * PLATFORM_FEE_RATE);
const creatorReceives = effectiveAmount - fee;
const valid = Number.isSafeInteger(effectiveAmount) && effectiveAmount >= 100;

async function handleSubmit(event) {
event.preventDefault();

if (!valid) {
  showToast("Minimum support is ₦100");
  return;
}
if (!email.trim()) {
  showToast("Enter your email address");
  return;
}
setProcessing(true);
try {
  const { data, error } = await supabase.functions.invoke("clever-api", {
    
      body: {
        creator_id: creator.id,
        amount_naira: effectiveAmount,
        email: email.trim(),
        supporter_name: anonymous ? null : name.trim() || null,
        message: message.trim() || null,
        is_anonymous: anonymous,
      },
    }
  );
  
  if (error) {
    console.error("Payment initialization failed:", error);
    showToast("Could not initialize payment. Please try again.");
    setProcessing(false);
    return;
  }
  
  if (!data?.success || !data?.authorization_url) {
    showToast(data?.error || "Payment initialization failed");
    setProcessing(false);
    return;
  }
  
  window.location.assign(data.authorization_url);
  
} catch (error) {
  console.error("Payment error:", error);
  showToast("Something went wrong. Please try again.");
  setProcessing(false);
}

}

return (
<div>
  <PublicHeader />
  <main className="mx-auto max-w-xl px-5 py-10">
    <PageHeader
      title={`Support ${creator.displayName}`}
      subtitle={`@${creator.username} · ${creator.category}`}
    />
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-semibold">Choose an amount</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {suggestedAmounts.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setAmount(option);
                setCustomAmount("");
              }}
              className={`rounded-2xl border py-3 text-sm font-semibold transition ${!customAmount.trim() && amount === option ? "border-brand bg-brand-soft text-brand" : "border-ink-border bg-ink text-paper hover:border-brand"}`}
            >
              {formatNaira(option)}
            </button>
          ))}
        </div>
        <input
          type="text"
          inputMode="numeric"
          value={customAmount}
          onChange={(event) => setCustomAmount(event.target.value)}
          placeholder="Or enter a custom amount (₦)"
          aria-label="Custom amount in naira"
          className="input-field mt-3"
        />
      </div>
      <div>
        <label htmlFor="supporterEmail" className="mb-1.5 block text-sm font-semibold">
          Your email address
        </label>
        <input
          id="supporterEmail"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
          className="input-field"
        />
      </div>
      <div>
        <label htmlFor="supporterName" className="mb-1.5 block text-sm font-semibold">
          Your name (optional)
        </label>
        <input
          id="supporterName"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Adaeze"
          disabled={anonymous}
          className="input-field disabled:opacity-50"
        />
        <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(event) => setAnonymous(event.target.checked)}
            className="h-4 w-4 accent-[#05E177]"
          />
          Give anonymously
        </label>
      </div>
      <div>
        <label htmlFor="supportMessage" className="mb-1.5 block text-sm font-semibold">
          Message (optional)
        </label>
        <textarea
          id="supportMessage"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Say something kind…"
          rows={2}
          maxLength={140}
          className="input-field resize-none"
        />
      </div>
      {effectiveAmount > 0 && (
        <div className="rounded-2xl border border-ink-border bg-ink p-4 text-sm">
          <div className="flex justify-between text-muted">
            <span>Support</span>
            <span>{formatNaira(effectiveAmount)}</span>
          </div>
          <div className="mt-1 flex justify-between text-muted">
            <span>Platform fee (5%)</span>
            <span>{formatNaira(fee)}</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-ink-border pt-2 font-semibold">
            <span>{creator.displayName.split(" ")[0]} receives</span>
            <span className="text-brand">{formatNaira(creatorReceives)}</span>
          </div>
        </div>
      )}
      <button
        type="submit"
        disabled={!valid || !email.trim() || processing}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
      >
        {processing ? "Preparing payment..." : "Continue"}
        {!processing && <ArrowRight size={18} />}
      </button>
      <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
        <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand" />
        Secure payment powered by Paystack. No payment is taken until you complete checkout. See the{" "}
        <Link to="/terms" className="font-semibold text-brand">
          Terms
        </Link>{" "}
        for fee details.
      </p>
    </form>
  </main>
</div>
);
}
