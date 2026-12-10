
import { ArrowRight, Heart, Menu } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen bg-[#F9F8F4] text-[#111111]">

      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">

        <a href="/" className="text-2xl font-extrabold tracking-tight">
          doMe<span className="text-[#00C96A]">Small</span>Thing
        </a>

        <div className="hidden items-center gap-9 text-sm font-medium md:flex">
          <a href="#how-it-works" className="hover:text-[#00B85C]">
            How it works
          </a>
          <a href="#discover" className="hover:text-[#00B85C]">
            Discover
          </a>
          <a href="#about" className="hover:text-[#00B85C]">
            About
          </a>
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <button className="text-sm font-semibold">
            Log in
          </button>
          <button className="rounded-full bg-[#00D66B] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#00C263]">
            Start receiving support
          </button>
        </div>

        <button className="rounded-full border border-gray-200 p-3 md:hidden" aria-label="Open menu">
          <Menu size={21} />
        </button>

      </nav>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 md:grid-cols-2 md:pt-24 lg:px-12">

        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#00D66B]/30 bg-[#00D66B]/10 px-4 py-2 text-xs font-bold">
            <span className="h-2 w-2 rounded-full bg-[#00C96A]" />
            SUPPORT CREATIVITY. SUPPORT PEOPLE.
          </div>

          <h1 className="max-w-xl text-5xl font-extrabold leading-[1.08] tracking-tight md:text-7xl">
            Small Support.
            <span className="block text-[#00C96A]">
              Big Impact.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 md:text-lg">
            Give the people you believe in a reason to keep creating.
            Support Nigerian creators with just a little something.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-3 rounded-full bg-[#00D66B] px-7 py-4 font-bold text-black transition hover:bg-[#00C263]">
              Start receiving support
              <ArrowRight size={19} />
            </button>

            <button className="rounded-full border border-gray-300 px-7 py-4 font-bold transition hover:bg-white">
              Explore creators
            </button>
          </div>

          <div className="mt-9 flex items-center gap-3 text-sm text-gray-500">
            <Heart size={17} className="text-[#00C96A]" />
            Small gestures can make a big difference.
          </div>
        </div>

        {/* Support preview */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#00D66B]/20 blur-3xl" />

          <div className="relative rounded-[30px] border border-gray-200 bg-white p-7 shadow-xl shadow-black/5">

            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">A little support ❤️</span>
              <span className="rounded-full bg-[#E8FFF2] px-3 py-2 text-xs font-bold text-[#008A48]">
                Preview
              </span>
            </div>

            <div className="mt-9 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E8FFF2]">
                <Heart size={35} fill="#00D66B" color="#00D66B" />
              </div>

              <h2 className="mt-5 text-2xl font-extrabold">
                Support a creator
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Your little contribution means a lot.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {['₦500', '₦1,000', '₦2,000'].map(amount => (
                <button
                  key={amount}
                  className="rounded-xl border border-gray-200 py-4 text-sm font-bold hover:border-[#00D66B] hover:bg-[#E8FFF2]"
                >
                  {amount}
                </button>
              ))}
            </div>

            <button className="mt-5 w-full rounded-xl bg-[#00D66B] py-4 font-bold text-black">
              Send support
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              A little something goes a long way.
            </p>

          </div>
        </div>

      </section>

      {/* Bottom message */}
      <section id="about" className="border-t border-gray-200 px-6 py-12 text-center">
        <p className="text-sm font-medium text-gray-500">
          Built for people who believe in people.
        </p>
        <p className="mt-2 font-bold">
          doMeSmallThing 🇳🇬
        </p>
      </section>

    </main>
  )
}

export default App
