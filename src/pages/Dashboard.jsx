import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  Copy,
  Eye,
  Pencil,
  Heart,
  Users,
  Wallet,
  Settings as SettingsIcon,
  ArrowDownToLine,
  X,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import AppLayout from "../components/AppLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { formatNaira } from "../utils/format.js";
import { supabase } from "../lib/supabase.js";

export default function Dashboard() {
  const { profile, isOnboarded } = useAuth();
  const { showToast } = useToast();

  const [balance, setBalance] = useState(0);
  const [totalReceived, setTotalReceived] = useState(0);
  const [supporters, setSupporters] = useState(0);
  const [withdrawals, setWithdrawals] = useState([]);
  const [recentSupports, setRecentSupports] = useState([]);

  const [loading, setLoading] = useState(true);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [amount, setAmount] = useState("");
  const [bankName, setBankName] = useState("");
  const [bankCode, setBankCode] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [withdrawalPin, setWithdrawalPin] = useState("");

  useEffect(() => {
    if (profile?.id) {
      loadDashboard();
    }
  }, [profile?.id]);

  async function loadDashboard() {
    setLoading(true);

    try {
      const { data: balanceData, error: balanceError } = await supabase
        .from("creator_balances")
        .select("*")
        .eq("creator_id", profile.id)
        .maybeSingle();
      if (balanceError) throw balanceError;

      if (balanceData) {
        setBalance(
          Number(
            balanceData.available_balance_kobo ??
              balanceData.available_kobo ??
              balanceData.balance_kobo ??
              0
          )
        );
        setTotalReceived(Number(balanceData.total_earnings_kobo || 0));
        setSupporters(Number(balanceData.total_supports || 0));
      }

      const { data: withdrawalData, error: withdrawalError } = await supabase
        .from("withdrawals")
        .select("*")
        .eq("creator_id", profile.id)
        .order("created_at", { ascending: false });
      if (withdrawalError) throw withdrawalError;
      setWithdrawals(withdrawalData || []);

      const { data: supportData, error: supportError } = await supabase
        .from("support_transactions")
        .select(
          "id, supporter_name, is_anonymous, message, amount_kobo, creator_amount_kobo, created_at"
        )
        .eq("creator_id", profile.id)
        .eq("payment_status", "successful")
        .order("created_at", { ascending: false })
        .limit(3);
      if (supportError) throw supportError;
      setRecentSupports(supportData || []);
    } catch (error) {
      console.error("Dashboard loading failed:", error);
      showToast("Could not load your wallet information");
    } finally {
      setLoading(false);
    }
  }

  if (!isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  if (!profile) {
    return null;
  }

  const shareLink = `${window.location.host}/${profile.username}`;

  const initials = (profile.displayName || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/${profile.username}`
      );
      showToast("Link copied");
    } catch {
      showToast("Long-press the link to copy it");
    }
  }

  async function handleWithdrawal(event) {
    event.preventDefault();

    const amountInNaira = Number(amount);
    if (!amountInNaira || amountInNaira < 100) {
      showToast("Minimum withdrawal is ₦100");
      return;
    }
    const amountKobo = Math.round(amountInNaira * 100);
    if (amountKobo > balance) {
      showToast("Insufficient available balance");
      return;
    }
    if (!bankName || !bankCode || !accountName || !accountNumber) {
      showToast("Please complete all bank details");
      return;
    }
    if (!/^\d{10}$/.test(accountNumber)) {
      showToast("Enter a valid 10-digit account number");
      return;
    }
    if (!/^\d{4}$/.test(withdrawalPin)) {
      showToast("Enter your 4-digit withdrawal PIN");
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc("request_withdrawal", {
        p_amount_kobo: amountKobo,
        p_transfer_fee_kobo: 0,
        p_bank_name: bankName.trim(),
        p_account_name: accountName.trim(),
        p_account_number: accountNumber.trim(),
        p_bank_code: bankCode.trim(),
        p_currency: "NGN",
        p_pin: withdrawalPin,
      });
      if (error) throw error;

      if (!data) {
        showToast("Incorrect PIN or temporarily locked. Please try again later.");
        setWithdrawalPin("");
        return;
      }

      showToast("Withdrawal request submitted");
      setAmount("");
      setBankName("");
      setBankCode("");
      setAccountName("");
      setAccountNumber("");
      setWithdrawalPin("");
      setShowWithdraw(false);
      await loadDashboard();
    } catch (error) {
      console.error("Withdrawal failed:", error);
      showToast(error.message || "Withdrawal request failed");
    } finally {
      setSubmitting(false);
    }
  }

  const stats = [
    {
      label: "Total received",
      value: formatNaira(totalReceived / 100),
      icon: Wallet,
    },
    {
      label: "Supporters",
      value: supporters,
      icon: Users,
    },
    {
      label: "Profile views",
      value: 0,
      icon: Eye,
    },
  ];

  function withdrawalStatus(status) {
    if (status === "successful") {
      return {
        label: "Successful",
        icon: CheckCircle,
        style: "text-green-400",
      };
    }

    if (status === "failed") {
      return {
        label: "Failed",
        icon: AlertCircle,
        style: "text-red-400",
      };
    }

    return {
      label: status === "processing" ? "Processing" : "Pending",
      icon: Clock,
      style: "text-yellow-400",
    };
  }

  return (
    <AppLayout>
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Welcome back</p>
          <h1 className="text-2xl font-bold">{profile.displayName}</h1>
        </div>
        {profile.avatar ? (
          <img
            src={profile.avatar}
            alt=""
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-ink">
            {initials}
          </div>
        )}
      </header>

      <section className="card mt-6 border-brand/40">
        <p className="text-sm text-muted">Your public page</p>
        <p className="mt-1 break-all text-base font-semibold text-paper">
          {shareLink}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="btn-primary !py-2.5 text-sm"
          >
            <Copy size={16} />
            Copy link
          </button>
          <Link
            to={`/${profile.username}`}
            className="btn-secondary !py-2.5 text-sm"
          >
            View page
          </Link>
        </div>
      </section>

      {/* WALLET */}
      <section className="card mt-6 border-brand/40">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">Available balance</p>
            <h2 className="mt-2 text-3xl font-bold">
              {loading ? "Loading..." : formatNaira(balance / 100)}
            </h2>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/15">
            <Wallet size={23} className="text-brand" />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowWithdraw(true)}
          disabled={loading || balance < 10000}
          className="btn-primary mt-5 w-full !py-3 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowDownToLine size={18} />
          Withdraw Money
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          Minimum withdrawal: ₦100
        </p>
      </section>

      {/* STATS */}
      <section className="mt-6 grid grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card !p-4">
            <Icon size={18} className="text-brand" />
            <p className="mt-3 text-base font-bold leading-tight sm:text-lg">
              {value}
            </p>
            <p className="mt-1 text-xs text-muted">{label}</p>
          </div>
        ))}
      </section>

      {/* ACTIONS */}
      <section className="mt-6 grid grid-cols-2 gap-3">
        <Link
          to="/edit-profile"
          className="card flex items-center gap-3 transition hover:border-brand"
        >
          <Pencil size={18} className="text-brand" />
          <span className="font-semibold">Edit profile</span>
        </Link>
        <Link
          to="/settings"
          className="card flex items-center gap-3 transition hover:border-brand"
        >
          <SettingsIcon size={18} className="text-brand" />
          <span className="font-semibold">Settings</span>
        </Link>
      </section>

      {/* WITHDRAWAL HISTORY */}
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Withdrawal history</h2>
        </div>
        {withdrawals.length === 0 ? (
          <EmptyState
            icon={Wallet}
            title="No withdrawals yet"
            text="Your withdrawal requests will appear here."
          />
        ) : (
          <div className="space-y-3">
            {withdrawals.map((item) => {
              const status = withdrawalStatus(item.status);
              const StatusIcon = status.icon;
              return (
                <div
                  key={item.id}
                  className="card flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold">
                      {formatNaira(Number(item.amount_kobo) / 100)}
                    </p>
                    <p className="mt-1 text-xs text-muted">{item.bank_name}</p>
                    <p className="mt-1 text-xs text-muted">
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString()
                        : ""}
                    </p>
                  </div>
                  <div className={`flex items-center gap-1 text-xs ${status.style}`}>
                    <StatusIcon size={14} />
                    {status.label}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* RECENT SUPPORT */}
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent support</h2>
          <Link to="/transactions" className="text-sm font-semibold text-brand">
            See all
          </Link>
        </div>
        {recentSupports.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Your support activity"
            text="Your supporters will appear here when they send you support."
          />
        ) : (
          <div className="space-y-3">
            {recentSupports.map((item) => (
              <div key={item.id} className="card flex items-start gap-3">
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
                          ? new Date(item.created_at).toLocaleDateString()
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

      {/* WITHDRAWAL FORM */}
      {showWithdraw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#052E1F] p-5">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Withdraw Money</h2>
                <p className="mt-1 text-sm text-muted">
                  Enter your bank details.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowWithdraw(false)}
                className="rounded-full p-2 hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mb-5 rounded-xl bg-white/5 p-4">
              <p className="text-sm text-muted">Available balance</p>
              <p className="mt-1 text-2xl font-bold">
                {formatNaira(balance / 100)}
              </p>
            </div>
            <form onSubmit={handleWithdrawal} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Amount (₦)
                </label>
                <input
                  type="number"
                  min="100"
                  step="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-paper outline-none focus:border-brand"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Bank name
                </label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="e.g. Access Bank"
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-paper outline-none focus:border-brand"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Bank code
                </label>
                <input
                  type="text"
                  value={bankCode}
                  onChange={(e) => setBankCode(e.target.value)}
                  placeholder="Bank code"
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-paper outline-none focus:border-brand"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Account number
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  value={accountNumber}
                  onChange={(e) =>
                    setAccountNumber(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="10-digit account number"
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-paper outline-none focus:border-brand"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Account name
                </label>
                <input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="Name on bank account"
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-paper outline-none focus:border-brand"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  4-digit Withdrawal PIN
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]{4}"
                  maxLength={4}
                  autoComplete="off"
                  value={withdrawalPin}
                  onChange={(e) =>
                    setWithdrawalPin(
                      e.target.value.replace(/\D/g, "").slice(0, 4)
                    )
                  }
                  placeholder="Enter your 4-digit PIN"
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-paper outline-none focus:border-brand"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full !py-3 disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Request Withdrawal"}
              </button>
              <p className="text-center text-xs text-muted">
                Minimum withdrawal is ₦100.
              </p>
            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
