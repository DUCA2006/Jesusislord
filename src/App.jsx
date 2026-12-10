
import { useState } from 'react'
import {
  ArrowRight,
  Heart,
  Menu,
  X,
  Check,
  Coffee,
  Users,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Instagram,
  Twitter,
  Youtube,
  Wallet,
  Gift
} from 'lucide-react'

const amounts = [500, 1000, 2000]

const creators = [
  {
    name: 'Tobi Creates',
    username: '@tobicreates',
    category: 'Digital Artist',
    initials: 'TC',
    color: 'bg-[#E8E4FF]',
    textColor: 'text-[#6551B8]',
    description: 'Creating illustrations and sharing creativity with the world.'
  },
  {
    name: 'Ada Writes',
    username: '@adawrites',
    category: 'Writer',
    initials: 'AW',
    color: 'bg-[#FFE9E2]',
    textColor: 'text-[#B85B3E]',
    description: 'Stories, words and thoughts worth sharing.'
  },
  {
    name: 'Daniel Films',
    username: '@danielfilms',
    category: 'Content Creator',
    initials: 'DF',
    color: 'bg-[#DFF4E9]',
    textColor: 'text-[#287A50]',
    description: 'Making videos, documenting life and telling stories.'
  }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedAmount, setSelectedAmount] = useState(1000)
  const [customAmount, setCustomAmount] = useState('')
  const [showMessage, setShowMessage] = useState(false)

  const finalAmount = customAmount !== ''
    ? Number(customAmount)
    : selectedAmount

  const validAmount = Number.isFinite(finalAmount) && finalAmount >= 100

  const closeMenu = () => setMenuOpen(false)

  const handleSupport = () => {
    setShowMessage(true)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F9F8F4] text-[#111111]">

      {/* Navigation */}
      <nav className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10 lg:px-12">

        <a href="#home" className="text-[23px] font-extrabold tracking-tight">
          doMe<span className="text-[#00C96A]">Small</span>Thing
        </a>

        <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
          <a href="#how-it-works" className="transition hover:text-[#00B85C]">
            How it works
          </a>
          <a href="#discover" className="transition hover:text-[#00B85C]">
            Discover creators
          </a>
          <a href="#about" className="transition hover:text-[#00B85C]">
            About
          </a>
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <a href="#creator-preview" className="text-sm font-bold hover:text-[#00B85C]">
            Log in
          </a>
          <a
            href="#creator-preview"
            className="rounded-full bg-[#00D66B] px-6 py-3.5 text-sm font-extrabold transition hover:bg-[#00C263]"
          >
            Start receiving support
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full border border-gray-200 bg-white p-3 md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute left-0 right-0 top-[76px] z-40 border-b border-gray-200 bg-[#F9F8F4] px-6 py-6 shadow-lg md:hidden">
          <div className="flex flex-col gap-5 text-sm font-semibold">
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#discover" onClick={closeMenu}>Discover creators</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#creator-preview" onClick={closeMenu}>Log in</a>
            <a
              href="#creator-preview"
              onClick={closeMenu}
              className="rounded-full bg-[#00D66B] px-5 py-3.5 text-center font-extrabold"
            >
              Start receiving support
            </a>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="home" className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 md:grid-cols-2 md:px-10 md:pb-28 md:pt-20 lg:px-12">

        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#00D66B]/30 bg-[#00D66B]/10 px-4 py-2.5 text-[10px] font-extrabold tracking-[0.12em] text-[#087D43] sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#00C96A]" />
            SUPPORT CREATIVITY. SUPPORT PEOPLE.
          </div>

          <h1 className="max-w-xl text-[46px] font-extrabold leading-[1.06] tracking-[-0.055em] sm:text-6xl md:text-7xl">
            Small Support.
            <span className="mt-1 block text-[#00C96A]">
              Big Impact.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 md:text-lg">
            Help your favourite creators keep doing what they love.
            A little support can go a long way.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#creator-preview"
              className="flex items-center justify-center gap-3 rounded-full bg-[#00D66B] px-7 py-4 font-extrabold transition hover:bg-[#00C263]"
            >
              Start receiving support
              <ArrowRight size={19} />
            </a>

            <a
              href="#discover"
              className="flex items-center justify-center gap-2 rounded-full border border-gray-300 px-7 py-4 font-bold transition hover:border-black hover:bg-white"
            >
              Explore creators
            </a>
          </div>

          <div className="mt-9 flex items-center gap-3 text-sm text-gray-500">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5F9ED]">
              <Heart size={17} className="text-[#00B85C]" />
            </div>
            Small gestures can make a big difference.
          </div>
        </div>

        {/* Interactive support card */}
        <div id="creator-preview" className="relative mx-auto w-full max-w-[430px] scroll-mt-24">

          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#00D66B]/20 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[#F5D9A8]/30 blur-3xl" />

          <div className="relative rounded-[28px] border border-gray-200/80 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.07)] sm:p-8">

            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold">A little support ❤️</span>
              <span className="rounded-full bg-[#E8FFF2] px-3 py-2 text-[10px] font-extrabold text-[#008A48]">
                LIVE PREVIEW
              </span>
            </div>

            <div className="mt-8 text-center">
              <div className="mx-auto flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#E8FFF2]">
                <Heart size={34} fill="#00D66B" color="#00D66B" />
              </div>

              <h2 className="mt-5 text-2xl font-extrabold tracking-tight">
                Support a creator
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Your little contribution means a lot.
              </p>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-bold text-gray-500">
                CHOOSE AN AMOUNT
              </p>

              <div className="grid grid-cols-3 gap-3">
                {amounts.map(amount => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount)
                      setCustomAmount('')
                      setShowMessage(false)
                    }}
                    className={`rounded-xl border py-3.5 text-sm font-extrabold transition ${
                      selectedAmount === amount && customAmount === ''
                        ? 'border-[#00C96A] bg-[#E8FFF2] text-[#087D43]'
                        : 'border-gray-200 bg-white hover:border-[#00D66B]'
                    }`}
                  >
                    ₦{amount.toLocaleString('en-NG')}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="custom-amount" className="mb-2 block text-xs font-bold text-gray-500">
                OR ENTER YOUR OWN AMOUNT
              </label>
              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-[#00C96A]">
                <span className="font-bold text-gray-500">₦</span>
                <input
                  id="custom-amount"
                  type="number"
                  min="100"
                  value={customAmount}
                  onChange={(event) => {
                    setCustomAmount(event.target.value)
                    setShowMessage(false)
                  }}
                  placeholder="Enter amount"
                  className="w-full border-0 bg-transparent px-3 py-4 text-sm font-bold outline-none"
                />
              </div>
              <p className="mt-2 text-[11px] text-gray-400">
                Minimum support amount: ₦100
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-[#F8F8F6] px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Your support</span>
                <span className="text-lg font-extrabold">
                  ₦{(validAmount ? finalAmount : 0).toLocaleString('en-NG')}
                </span>
              </div>
            </div>

            <button
              onClick={handleSupport}
              disabled={!validAmount}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#00D66B] py-4 font-extrabold transition hover:bg-[#00C263] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
              <ArrowRight size={18} />
            </button>

            {showMessage && (
              <p className="mt-3 rounded-lg bg-[#E8FFF2] p-3 text-center text-xs font-semibold text-[#087D43]">
                Great choice! Payment checkout will be connected in our Paystack integration stage.
              </p>
            )}

            <p className="mt-4 text-center text-[11px] text-gray-400">
              This is a preview. Payments are not connected yet.
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-gray-200 bg-white/60 px-5 py-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4">

          <div className="flex items-center justify-center gap-3">
            <Heart size={20} className="text-[#00C96A]" />
            <span className="text-sm font-bold">Made for creators</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Wallet size={20} className="text-[#00C96A]" />
            <span className="text-sm font-bold">Simple support experience</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <ShieldCheck size={20} className="text-[#00C96A]" />
            <span className="text-sm font-bold">Built with trust in mind</span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-extrabold tracking-[0.16em] text-[#00A957]">
              SIMPLE BY DESIGN
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Supporting someone is easy.
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-500">
              No complicated process. Just a simple way to show someone you believe in them.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl border border-gray-200 bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8FFF2] text-[#00A957]">
                <Users size={23} />
              </div>
              <p className="mt-7 text-xs font-extrabold tracking-widest text-gray-400">01 — DISCOVER</p>
              <h3 className="mt-3 text-xl font-extrabold">Find your people.</h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                Discover creators, artists, writers and people doing things you love.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8FFF2] text-[#00A957]">
                <Heart size={23} />
              </div>
              <p className="mt-7 text-xs font-extrabold tracking-widest text-gray-400">02 — SUPPORT</p>
              <h3 className="mt-3 text-xl font-extrabold">Give a little something.</h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                Choose an amount that works for you and send your support.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8FFF2] text-[#00A957]">
                <Sparkles size={23} />
              </div>
              <p className="mt-7 text-xs font-extrabold tracking-widest text-gray-400">03 — MAKE AN IMPACT</p>
              <h3 className="mt-3 text-xl font-extrabold">Keep them going.</h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                Your encouragement helps creators keep doing what they love.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Discover creators */}
      <section id="discover" className="scroll-mt-20 bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold tracking-[0.16em] text-[#00A957]">
                THE PEOPLE BEHIND THE CREATIVITY
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Meet the creators.
              </h2>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                A glimpse of the amazing people our platform is built for.
              </p>
            </div>

            <a href="#creator-preview" className="inline-flex items-center gap-2 text-sm font-extrabold text-[#009C50]">
              Become a creator <ArrowRight size={17} />
            </a>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {creators.map(creator => (
              <div key={creator.username} className="rounded-3xl border border-gray-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-extrabold ${creator.color} ${creator.textColor}`}>
                  {creator.initials}
                </div>

                <div className="mt-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#009C50]">
                    {creator.category}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold">{creator.name}</h3>
                  <p className="mt-1 text-xs text-gray-400">{creator.username}</p>
                  <p className="mt-4 min-h-[48px] text-sm leading-6 text-gray-500">
                    {creator.description}
                  </p>
                </div>

                <a
                  href="#creator-preview"
                  className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5 text-sm font-extrabold"
                >
                  View creator
                  <ChevronRight size={18} className="text-[#00A957]" />
                </a>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            These are sample profiles for demonstration. Real creator profiles will come later.
          </p>
        </div>
      </section>

      {/* Creator CTA */}
      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#111111] px-7 py-14 text-center text-white sm:px-12 md:py-20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00D66B] text-black">
            <Gift size={27} />
          </div>

          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Your creativity deserves support.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
            Create your space, share what you do and let the people who believe in you show their support.
          </p>

          <a
            href="#creator-preview"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#00D66B] px-7 py-4 font-extrabold text-black transition hover:bg-[#00C263]"
          >
            Get started
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-gray-200 bg-white px-5 pb-8 pt-14 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-4">

          <div className="sm:col-span-2">
            <a href="#home" className="text-2xl font-extrabold tracking-tight">
              doMe<span className="text-[#00C96A]">Small</span>Thing
            </a>
            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-500">
              A little support can make a big difference. Built for people who believe in people.
            </p>
            <div className="mt-5 flex items-center gap-4 text-gray-500">
              <a href="#about" aria-label="Instagram"><Instagram size={19} /></a>
              <a href="#about" aria-label="Twitter"><Twitter size={19} /></a>
              <a href="#about" aria-label="YouTube"><Youtube size={19} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-extrabold">Explore</h4>
            <div className="mt-5 flex flex-col gap-4 text-sm text-gray-500">
              <a href="#discover" className="hover:text-black">Discover creators</a>
              <a href="#how-it-works" className="hover:text-black">How it works</a>
              <a href="#creator-preview" className="hover:text-black">Become a creator</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-extrabold">Our platform</h4>
            <div className="mt-5 flex flex-col gap-4 text-sm text-gray-500">
              <a href="#about" className="hover:text-black">About us</a>
              <a href="#about" className="hover:text-black">Privacy</a>
              <a href="#about" className="hover:text-black">Terms</a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-6xl flex-col justify-between gap-3 border-t border-gray-100 pt-7 text-xs text-gray-400 sm:flex-row">
          <p>© {new Date().getFullYear()} doMeSmallThing. All rights reserved.</p>
          <p>Made with <span className="text-[#00C96A]">♥</span> in Nigeria 🇳🇬</p>
        </div>
      </footer>

    </main>
  )
}

export default App
