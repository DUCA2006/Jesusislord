
import { useState } from 'react'
import {
  ArrowRight,
  Heart,
  Menu,
  X,
  Coffee,
  ArrowUpRight
} from 'lucide-react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="min-h-screen bg-[#F9F8F4] text-[#171717]">

      {/* Navigation */}
      <header className="relative z-50 border-b border-black/[0.06]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10 lg:px-14">

          <a href="#home" className="text-[23px] font-extrabold tracking-[-1.3px]">
            doMe<span className="text-[#00B85C]">Small</span>Thing
          </a>

          <div className="hidden items-center gap-9 text-[14px] font-medium md:flex">
            <a href="#how-it-works" className="transition hover:text-[#00A957]">
              How it works
            </a>
            <a href="#for-creators" className="transition hover:text-[#00A957]">
              For creators
            </a>
            <a href="#for-supporters" className="transition hover:text-[#00A957]">
              For supporters
            </a>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <a
              href="#for-creators"
              className="text-sm font-bold transition hover:text-[#00A957]"
            >
              Log in
            </a>

            <a
              href="#for-creators"
              className="rounded-full bg-[#00D66B] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-[#00C263]"
            >
              Start a page
              <ArrowUpRight size={15} className="ml-2 inline" />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white md:hidden"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="absolute left-0 right-0 top-full border-b border-black/10 bg-[#F9F8F4] px-6 py-7 shadow-lg md:hidden">
            <div className="flex flex-col gap-6 text-sm font-semibold">
              <a href="#how-it-works" onClick={closeMenu}>How it works</a>
              <a href="#for-creators" onClick={closeMenu}>For creators</a>
              <a href="#for-supporters" onClick={closeMenu}>For supporters</a>
              <a href="#for-creators" onClick={closeMenu}>Log in</a>

              <a
                href="#for-creators"
                onClick={closeMenu}
                className="rounded-full bg-[#00D66B] px-5 py-4 text-center font-bold text-black"
              >
                Start a page
                <ArrowUpRight size={16} className="ml-2 inline" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="px-5 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-7xl items-center gap-12 py-16 md:grid-cols-[1.08fr_0.92fr] md:py-24 lg:gap-20 lg:py-28">

          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#00B85C]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#078849]">
                Made for Nigerian creators
              </span>
            </div>

            <h1 className="max-w-[700px] text-[47px] font-extrabold leading-[1.06] tracking-[-2.8px] sm:text-6xl md:text-[65px] lg:text-[76px]">
              Make what you love.
              <span className="mt-2 block text-[#00B85C]">
                Let your people support it.
              </span>
            </h1>

            <p className="mt-7 max-w-[490px] text-[16px] leading-[1.9] text-[#686868] md:text-[17px]">
              A simple way for the people who enjoy what you do to support you.
              Share your page, receive a little something and keep creating.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#for-creators"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#00D66B] px-7 py-[17px] text-sm font-bold text-black transition hover:bg-[#00C263]"
              >
                I'm a creator
                <ArrowRight size={18} />
              </a>

              <a
                href="#for-supporters"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-black/15 px-7 py-[17px] text-sm font-bold transition hover:border-black hover:bg-white"
              >
                I want to support
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-[#777]">
              <Heart size={17} className="fill-[#00B85C] text-[#00B85C]" />
              <span>Small support. Big impact.</span>
            </div>
          </div>

          {/* Brand visual */}
          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="relative min-h-[390px] overflow-hidden rounded-[4px] bg-[#DFF5E8] p-7 sm:min-h-[470px] sm:p-10">

              <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[1px] border-[#00A957]/20" />
              <div className="absolute -right-4 -top-8 h-44 w-44 rounded-full border-[1px] border-[#00A957]/20" />

              <div className="relative flex h-full min-h-[330px] flex-col justify-between sm:min-h-[390px]">

                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#237A4B]">
                    doMeSmallThing
                  </span>
                  <span className="text-[11px] font-semibold text-[#237A4B]">
                    NIGERIA
                  </span>
                </div>

                <div className="relative py-10">
                  <div className="flex items-center gap-3">
                    <span className="h-[2px] w-10 bg-[#00A957]" />
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#237A4B]">
                      A little goes a long way
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-2">
                    <span className="text-[105px] font-extrabold leading-[0.9] tracking-[-9px] text-[#00A957] sm:text-[135px]">
                      ₦
                    </span>
                    <Heart
                      size={35}
                      strokeWidth={1.5}
                      className="mt-3 text-[#00A957]"
                    />
                  </div>

                  <h2 className="mt-5 max-w-[360px] text-[34px] font-extrabold leading-[1.1] tracking-[-1.5px] text-[#173B28] sm:text-[42px]">
                    Good things grow with support.
                  </h2>
                </div>

                <div className="flex items-end justify-between border-t border-[#00A957]/20 pt-5">
                  <p className="max-w-[210px] text-xs leading-6 text-[#397653]">
                    For the people making things happen, one small step at a time.
                  </p>
                  <Coffee size={27} strokeWidth={1.5} className="text-[#00A957]" />
                </div>

              </div>
            </div>

            <div className="absolute -bottom-3 -left-3 h-12 w-12 bg-[#00D66B] sm:-bottom-4 sm:-left-4" />
          </div>

        </div>
      </section>

      {/* Intro strip */}
      <section className="border-y border-black/[0.07] bg-white px-5 py-7 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm font-semibold text-[#444]">
            For the artists, writers, makers and dreamers.
          </p>
          <p className="text-sm text-[#777]">
            One community. Many ways to create.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-[620px]">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#078849]">
              Straightforward from the start
            </span>

            <h2 className="mt-5 text-[36px] font-extrabold leading-[1.12] tracking-[-1.8px] sm:text-5xl">
              Supporting good work shouldn't be complicated.
            </h2>

            <p className="mt-5 max-w-[510px] text-[15px] leading-8 text-[#777]">
              We believe showing appreciation should be simple. No long process.
              Just a direct connection between creators and the people who support them.
            </p>
          </div>

          <div className="mt-16 grid border-t border-black/10 md:grid-cols-3">

            <div className="border-b border-black/10 py-8 md:border-b-0 md:border-r md:pr-8">
              <span className="text-sm font-bold text-[#00A957]">01</span>
              <h3 className="mt-8 text-2xl font-extrabold tracking-tight">
                Create your page.
              </h3>
              <p className="mt-4 max-w-[300px] text-sm leading-7 text-[#777]">
                Set up your own space to introduce yourself and share what you create.
              </p>
            </div>

            <div className="border-b border-black/10 py-8 md:border-b-0 md:border-r md:px-8">
              <span className="text-sm font-bold text-[#00A957]">02</span>
              <h3 className="mt-8 text-2xl font-extrabold tracking-tight">
                Share your link.
              </h3>
              <p className="mt-4 max-w-[300px] text-sm leading-7 text-[#777]">
                Put your page wherever your community can find it.
              </p>
            </div>

            <div className="py-8 md:pl-8">
              <span className="text-sm font-bold text-[#00A957]">03</span>
              <h3 className="mt-8 text-2xl font-extrabold tracking-tight">
                Receive support.
              </h3>
              <p className="mt-4 max-w-[300px] text-sm leading-7 text-[#777]">
                Let the people who value your work show their appreciation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* For creators */}
      <section id="for-creators" className="scroll-mt-20 bg-[#153D29] px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8BE7B3]">
              For creators
            </span>

            <h2 className="mt-5 max-w-[570px] text-[38px] font-extrabold leading-[1.1] tracking-[-1.8px] sm:text-5xl">
              Your work deserves a little love.
            </h2>

            <p className="mt-6 max-w-[480px] text-[15px] leading-8 text-white/70">
              Whether you make videos, write, design, teach, entertain or build
              something of your own, your supporters deserve a simple way to
              stand behind you.
            </p>

            <a
              href="#get-started"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#00D66B] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#00C263]"
            >
              Start receiving support
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="border-l border-white/20 py-4 pl-7 sm:pl-12">
            <p className="text-[25px] font-bold leading-[1.5] tracking-[-0.7px] sm:text-[32px]">
              You don't need millions of followers to have people who believe in what you do.
            </p>
            <div className="mt-8 h-[3px] w-16 bg-[#00D66B]" />
          </div>

        </div>
      </section>

      {/* For supporters */}
      <section id="for-supporters" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">

          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#078849]">
              For supporters
            </span>

            <h2 className="mt-5 max-w-[520px] text-[38px] font-extrabold leading-[1.1] tracking-[-1.8px] sm:text-5xl">
              You enjoy what they do. Let them know.
            </h2>
          </div>

          <div>
            <p className="text-[15px] leading-8 text-[#777]">
              Sometimes a little encouragement means everything. Support the
              people whose work makes you smile, teaches you something or
              inspires you to keep going.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#777]">
              Every contribution starts with one simple thing: appreciating
              someone else's effort.
            </p>

            <a
              href="#how-it-works"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#078849] transition hover:gap-4"
            >
              See how it works
              <ArrowRight size={17} />
            </a>
          </div>

        </div>
      </section>

      {/* Closing section */}
      <section id="get-started" className="px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto max-w-7xl bg-[#E5F6EB] px-7 py-14 text-center sm:px-12 sm:py-20">

          <Heart size={27} className="mx-auto text-[#00A957]" />

          <h2 className="mx-auto mt-6 max-w-[650px] text-[36px] font-extrabold leading-[1.1] tracking-[-1.8px] sm:text-5xl">
            A little support can go a long way.
          </h2>

          <p className="mx-auto mt-5 max-w-[490px] text-sm leading-7 text-[#64766A]">
            Good people make good things. Let's make it easier to support them.
          </p>

          <a
            href="#for-creators"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#00D66B] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#00C263]"
          >
            For creators
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-black/10 bg-white px-5 pb-8 pt-12 md:px-10">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">

          <div>
            <a href="#home" className="text-[23px] font-extrabold tracking-[-1.3px]">
              doMe<span className="text-[#00B85C]">Small</span>Thing
            </a>

            <p className="mt-4 max-w-[320px] text-sm leading-7 text-[#777]">
              Small support. Big impact. A platform built around people and the things they create.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-5 text-sm font-medium text-[#666]">
            <a href="#how-it-works" className="hover:text-[#00A957]">How it works</a>
            <a href="#for-creators" className="hover:text-[#00A957]">For creators</a>
            <a href="#for-supporters" className="hover:text-[#00A957]">For supporters</a>
            <a href="#about" className="hover:text-[#00A957]">About</a>
          </div>

        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-3 border-t border-black/[0.07] pt-6 text-xs text-[#999] sm:flex-row">
          <p>© {new Date().getFullYear()} doMeSmallThing</p>
          <p>Made for Nigeria 🇳🇬</p>
        </div>

      </footer>

    </main>
  )
}

export default App
