import { useState } from 'react'
import {
  Coffee,
  Heart,
  ShieldCheck,
  Sparkles,
  Instagram,
  Twitter,
  Youtube,
  Check,
  Wallet
} from 'lucide-react'

const PRESET_AMOUNTS = [500, 1000, 2000, 5000]

const formatNaira = (value) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(value)

export default function SupportPage({ creator, onSupport }) {
  const [selectedAmount, setSelectedAmount] = useState(PRESET_AMOUNTS[1])
  const [customAmount, setCustomAmount] = useState('')
  const [supporterName, setSupporterName] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount

  const handleCustomChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    setCustomAmount(value)
    setSelectedAmount(null)
  }

  const handlePresetClick = (amount) => {
    setSelectedAmount(amount)
    setCustomAmount('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!finalAmount || finalAmount < 100) {
      setError('Please enter an amount of at least ₦100.')
      return
    }

    setIsSubmitting(true)
    try {
      await onSupport?.({
        amount: finalAmount,
        supporterName: supporterName.trim() || 'Anonymous',
        message: message.trim(),
        creatorId: creator?.id
      })
    } catch (err) {
      setError('Payment could not be started. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialLinks = [
    { icon: Instagram, url: creator?.socials?.instagram, label: 'Instagram' },
    { icon: Twitter, url: creator?.socials?.twitter, label: 'Twitter' },
    { icon: Youtube, url: creator?.socials?.youtube, label: 'YouTube' }
  ].filter((s) => s.url)

  return (
    <div className="min-h-screen bg-[#FFF8F1] text-[#2B2118]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#F0E4D6] bg-[#FFF8F1]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2 font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFDD00]">
              <Coffee className="h-5 w-5 text-[#2B2118]" />
            </span>
            <span className="text-lg">{creator?.siteName || 'Support'}</span>
          </div>
          <a
            href="#support"
            className="rounded-full bg-[#2B2118] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#4a3a2b]"
          >
            Support
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12">
        {/* Profile */}
        <section className="flex flex-col items-center text-center">
          <div className="relative">
            {creator?.avatarUrl ? (
              <img
                src={creator.avatarUrl}
                alt={creator.name}
                className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-[#FFDD00] text-3xl font-bold shadow-md">
                {creator?.initials || '?'}
              </div>
            )}
          </div>

          <h1 className="mt-5 text-3xl font-extrabold">{creator?.name}</h1>
          {creator?.category && (
            <p className="mt-1 text-sm font-medium uppercase tracking-wide text-[#8A7660]">
              {creator.category}
            </p>
          )}
          {creator?.bio && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4B3A]">
              {creator.bio}
            </p>
          )}

          {socialLinks.length > 0 && (
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2B2118] shadow-sm transition hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Support form */}
        <section id="support" className="mx-auto mt-12 max-w-xl">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white p-6 shadow-lg shadow-[#F0DCC6]/60 sm:p-8"
          >
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-[#E0573A]" />
              <h2 className="text-xl font-bold">Buy me a coffee</h2>
            </div>
            <p className="mt-1 text-sm text-[#8A7660]">
              Every contribution helps keep the work going.
            </p>

            {/* Preset amounts */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PRESET_AMOUNTS.map((amount) => {
                const active = selectedAmount === amount && !customAmount
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => handlePresetClick(amount)}
                    className={`rounded-2xl border-2 px-3 py-3 text-sm font-bold transition ${
                      active
                        ? 'border-[#FFB800] bg-[#FFF4CC]'
                        : 'border-[#F0E4D6] bg-white hover:border-[#FFB800]'
                    }`}
                  >
                    {formatNaira(amount)}
                  </button>
                )
              })}
            </div>

            {/* Custom amount */}
            <label className="mt-5 block">
              <span className="mb-1 block text-sm font-semibold">Or enter an amount</span>
              <div className="flex items-center rounded-2xl border-2 border-[#F0E4D6] bg-white px-4 focus-within:border-[#FFB800]">
                <span className="font-bold text-[#8A7660]">₦</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={customAmount}
                  onChange={handleCustomChange}
                  placeholder="Custom amount"
                  className="w-full bg-transparent px-2 py-3 text-base outline-none"
                />
              </div>
            </label>

            {/* Supporter details */}
            <label className="mt-5 block">
              <span className="mb-1 block text-sm font-semibold">Your name (optional)</span>
              <input
                type="text"
                value={supporterName}
                onChange={(e) => setSupporterName(e.target.value)}
                maxLength={60}
                placeholder="Anonymous"
                className="w-full rounded-2xl border-2 border-[#F0E4D6] bg-white px-4 py-3 outline-none focus:border-[#FFB800]"
              />
            </label>

            <label className="mt-4 block">
              <span className="mb-1 block text-sm font-semibold">Message (optional)</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={280}
                rows={3}
                placeholder="Say something nice..."
                className="w-full resize-none rounded-2xl border-2 border-[#F0E4D6] bg-white px-4 py-3 outline-none focus:border-[#FFB800]"
              />
            </label>

            {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFDD00] px-6 py-4 text-base font-extrabold text-[#2B2118] shadow-md transition hover:bg-[#FFCC00] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Coffee className="h-5 w-5" />
              {isSubmitting
                ? 'Processing...'
                : `Support with ${formatNaira(finalAmount || 0)}`}
            </button>

            {/* Trust row */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#8A7660]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" /> Secure payment
              </span>
              <span className="flex items-center gap-1">
                <Wallet className="h-4 w-4" /> Card, bank transfer or USSD
              </span>
              <span className="flex items-center gap-1">
                <Check className="h-4 w-4" /> Naira payments
              </span>
            </div>
          </form>

          <p className="mt-6 flex items-center justify-center gap-1 text-center text-xs text-[#8A7660]">
            <Sparkles className="h-3.5 w-3.5" />
            Payments are processed by your chosen payment provider.
          </p>
        </section>
      </main>

      <footer className="border-t border-[#F0E4D6] py-6 text-center text-xs text-[#8A7660]">
        © {new Date().getFullYear()} {creator?.name || 'Creator'}. All rights reserved.
      </footer>
    </div>
  )
}
