import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Coffee, ShieldCheck } from 'lucide-react';
import { creators } from '../data/creators';

const PRESET_AMOUNTS = [500, 1000, 3000, 5000];
const MIN_AMOUNT = 100;
const MAX_AMOUNT = 500000;
const NOTE_LIMIT = 140;

const formatNaira = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);

export default function SupportFlow() {
  const { username } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const creator = creators.find(
    (item) => item.username?.toLowerCase() === username?.toLowerCase()
  );

  const initialAmount = Number(searchParams.get('amount')) || 1000;
  const [amount, setAmount] = useState(initialAmount);
  const [customAmount, setCustomAmount] = useState('');
  const [supporterName, setSupporterName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!creator) {
    return (
      <main className="min-h-screen bg-[#0E100F] px-5 py-16 text-[#F7F7F2]">
        <div className="mx-auto max-w-md rounded-2xl border border-[#262B28] bg-[#161917] p-6 text-center">
          <h1 className="text-xl font-semibold">Creator not found</h1>
          <p className="mt-2 text-sm text-[#9AA39C]">
            We couldn't find this creator, so there's nothing to support yet.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#05E177] px-5 py-3 text-sm font-semibold text-[#0E100F]"
          >
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  const handleCustomChange = (value) => {
    const digits = value.replace(/[^0-9]/g, '');
    setCustomAmount(digits);
    setAmount(Number(digits));
    setError('');
  };

  const selectPreset = (value) => {
    setAmount(value);
    setCustomAmount('');
    setError('');
  };

  const validate = () => {
    if (!amount || amount < MIN_AMOUNT) {
      return `The minimum support is ${formatNaira(MIN_AMOUNT)}.`;
    }
    if (amount > MAX_AMOUNT) {
      return `The maximum support is ${formatNaira(MAX_AMOUNT)}.`;
    }
    return '';
  };

  const handleConfirm = (event) => {
    event.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    setSubmitting(true);

    // Demo step: no money moves. Phase 4 replaces this with Paystack or Flutterwave.
    const params = new URLSearchParams({
      creator: creator.username,
      amount: String(amount),
    });
    navigate(`/support/success?${params.toString()}`);
  };

  return (
    <main className="min-h-screen bg-[#0E100F] text-[#F7F7F2]">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-6">
        <header className="flex items-center gap-3">
          <Link
            to={`/${creator.username}`}
            aria-label="Back to profile"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#262B28] bg-[#161917] text-[#9AA39C] transition hover:text-[#F7F7F2]"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#9AA39C]">Support</p>
            <h1 className="text-lg font-semibold">{creator.displayName}</h1>
          </div>
        </header>

        <form onSubmit={handleConfirm} className="mt-8 flex flex-1 flex-col gap-6">
          <section>
            <h2 className="text-sm font-semibold">Choose an amount</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {PRESET_AMOUNTS.map((preset) => {
                const selected = amount === preset && customAmount === '';
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => selectPreset(preset)}
                    aria-pressed={selected}
                    className={`rounded-xl border py-4 text-sm font-semibold transition ${
                      selected
                        ? 'border-[#05E177] bg-[#05E177]/10 text-[#05E177]'
                        : 'border-[#262B28] bg-[#161917] text-[#F7F7F2] hover:border-[#9AA39C]'
                    }`}
                  >
                    {formatNaira(preset)}
                  </button>
                );
              })}
            </div>

            <label className="mt-3 block">
              <span className="sr-only">Custom amount in Naira</span>
              <div className="flex items-center rounded-xl border border-[#262B28] bg-[#161917] px-4 focus-within:border-[#05E177]">
                <span className="text-sm text-[#9AA39C]">₦</span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  className="w-full bg-transparent py-4 pl-2 text-base text-[#F7F7F2] placeholder:text-[#9AA39C]/60 focus:outline-none"
                />
              </div>
            </label>
          </section>

          <section className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold">Your name (optional)</span>
              <input
                type="text"
                maxLength={40}
                value={supporterName}
                onChange={(e) => setSupporterName(e.target.value)}
                placeholder="Anonymous"
                className="mt-2 w-full rounded-xl border border-[#262B28] bg-[#161917] px-4 py-4 text-base text-[#F7F7F2] placeholder:text-[#9AA39C]/60 focus:border-[#05E177] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="flex items-center justify-between text-sm font-semibold">
                Leave a note (optional)
                <span className="text-xs font-normal text-[#9AA39C]">
                  {note.length}/{NOTE_LIMIT}
                </span>
              </span>
              <textarea
                rows={3}
                maxLength={NOTE_LIMIT}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Keep going, your work helps me."
                className="mt-2 w-full resize-none rounded-xl border border-[#262B28] bg-[#161917] px-4 py-4 text-base text-[#F7F7F2] placeholder:text-[#9AA39C]/60 focus:border-[#05E177] focus:outline-none"
              />
            </label>
          </section>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="mt-auto space-y-4 pt-4">
            <div className="flex items-start gap-3 rounded-xl border border-[#262B28] bg-[#161917] p-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#05E177]" />
              <p className="text-xs leading-relaxed text-[#9AA39C]">
                Demo mode: no money is charged. Real payments in NGN are added in the payment phase.
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting || !amount}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#05E177] px-6 py-4 text-base font-semibold text-[#0E100F] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Coffee size={18} />
              {amount ? `Confirm demo ${formatNaira(amount)}` : 'Enter an amount'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
