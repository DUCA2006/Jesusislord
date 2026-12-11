import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Heart, ArrowLeft } from 'lucide-react';
import { creators } from '../data/creators';

const formatNaira = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);

export default function SupportSuccess() {
  const [searchParams] = useSearchParams();
  const username = searchParams.get('creator');
  const amount = Number(searchParams.get('amount'));

  const creator = creators.find(
    (item) => item.username?.toLowerCase() === username?.toLowerCase()
  );

  return (
    <main className="min-h-screen bg-[#0E100F] text-[#F7F7F2]">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-5 py-12 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#05E177]/40 bg-[#05E177]/10">
          <CheckCircle2 size={44} className="text-[#05E177]" />
        </div>

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-[#05E177]">
          Demo complete
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          Thank you for your support
        </h1>

        {creator && amount > 0 ? (
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9AA39C]">
            You sent <span className="font-semibold text-[#F7F7F2]">{formatNaira(amount)}</span>{' '}
            to <span className="font-semibold text-[#F7F7F2]">{creator.displayName}</span>. Small
            support, big impact.
          </p>
        ) : (
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9AA39C]">
            Your support has been recorded. Small support, big impact.
          </p>
        )}

        <div className="mt-6 flex items-center gap-2 rounded-full border border-[#262B28] bg-[#161917] px-4 py-2 text-xs text-[#9AA39C]">
          <Heart size={14} className="text-[#05E177]" />
          doMeSmallThing
        </div>

        <div className="mt-10 flex w-full flex-col gap-3">
          {creator && (
            <Link
              to={`/${creator.username}`}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#05E177] px-6 py-4 text-base font-semibold text-[#0E100F] transition hover:brightness-110"
            >
              <ArrowLeft size={18} />
              Back to {creator.displayName}
            </Link>
          )}
          <Link
            to="/"
            className="flex w-full items-center justify-center rounded-full border border-[#262B28] bg-[#161917] px-6 py-4 text-base font-semibold text-[#F7F7F2] transition hover:border-[#9AA39C]"
          >
            Go to home
          </Link>
        </div>
      </div>
    </main>
  );
}
