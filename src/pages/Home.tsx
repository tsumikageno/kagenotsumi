import { Link } from 'react-router-dom'
import { getSinCount } from '../lib/storage'

export default function Home() {
  const sinCount = getSinCount()

  return (
    <div className="min-h-[calc(100vh-140px)]">
      {/* Hero with banner */}
      <section className="relative overflow-hidden border-b border-line">
        {/* Banner background */}
        <div className="absolute inset-0">
          <img
            src="/banner.jpg"
            alt=""
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-7 sm:py-24">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:gap-12">
            <div className="w-full shrink-0 md:w-auto">
              <div className="relative mx-auto w-fit max-w-full border border-line bg-black shadow-[0_0_70px_rgba(242,198,212,0.18),0_0_120px_rgba(255,255,255,0.10)]">
                <img
                  src="/profile.jpg"
                  alt="Official portrait of Kage no Tsumi"
                  className="block h-auto max-h-[420px] w-full max-w-[220px] object-contain sm:max-w-[280px] md:max-w-[320px]"
                />
                <div className="absolute bottom-0 left-0 right-0 border-t border-line bg-black/80 px-4 py-2 text-center">
                  <p className="text-[10px] tracking-wider text-pink">
                    OFFICIAL PORTRAIT · KAGE NO TSUMI
                  </p>
                </div>
              </div>
            </div>

            <div className="max-w-xl text-center md:text-left">
              <p className="text-[11px] font-semibold tracking-wider text-pink">
                KAGE NO TSUMI · IGN · 影
              </p>
              <h1 className="font-display glow-heading mt-3 text-5xl font-light leading-[0.95] sm:text-7xl">
                NO CAP. JUST CARRY.
              </h1>
              <p className="mt-3 font-display text-2xl font-light italic text-muted sm:text-3xl">
                Quiet support. Loud results.
              </p>
              <p className="mt-6 text-muted leading-relaxed">
                This is the hub — one name, many builds. Games, tools, and stories under
                the same shadow. No spotlight needed; the carry speaks for itself.
              </p>
              <p className="mt-3 text-faint text-sm leading-relaxed">
                Behind the handle is a story world too: he is not a hero, not a villain —
                the shadow left behind after every sin. Read it below.
              </p>

              <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="https://kagedeck.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white px-6 py-3 text-center text-xs font-bold tracking-wide text-black transition hover:bg-pink"
                >
                  OPEN KAGE DECK
                </a>
                <Link
                  to="/hub"
                  className="border border-white/30 px-6 py-3 text-center text-xs font-bold tracking-wide text-white transition hover:border-white"
                >
                  ENTER THE STORY
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pinned pages — clear routes for visitors and search crawlers */}
      <section aria-labelledby="pinned-pages-title" className="border-b border-line bg-black">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-7">
          <p className="text-[11px] font-semibold tracking-wider text-pink">START HERE</p>
          <h2 id="pinned-pages-title" className="font-display mt-2 text-3xl font-light sm:text-4xl">
            Pinned pages.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            The main paths into Kage no Tsumi — the person, the tools, and the story.
          </p>
          <div className="mt-7 grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
            <Link to="/about" className="group bg-surface p-6 transition hover:bg-black">
              <p className="text-[10px] tracking-widest text-faint">01 · PROFILE</p>
              <h3 className="mt-2 font-display text-2xl transition group-hover:text-pink">About Kage no Tsumi</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">The player behind the name, profile details, and official social links.</p>
              <span className="mt-5 inline-block text-xs font-bold tracking-wide text-white">MEET THE PLAYER →</span>
            </Link>
            <Link to="/hub" className="group bg-surface p-6 transition hover:bg-black">
              <p className="text-[10px] tracking-widest text-faint">02 · CHRONICLE</p>
              <h3 className="mt-2 font-display text-2xl transition group-hover:text-pink">The Story Hub</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Enter the official chronicle and explore the shadow left behind.</p>
              <span className="mt-5 inline-block text-xs font-bold tracking-wide text-white">READ THE CHRONICLE →</span>
            </Link>
            <Link to="/ign" className="group bg-surface p-6 transition hover:bg-black">
              <p className="text-[10px] tracking-widest text-faint">03 · GAMING TOOL</p>
              <h3 className="mt-2 font-display text-2xl transition group-hover:text-pink">IGN Generator</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Build a gaming name around your role, style, and chosen word.</p>
              <span className="mt-5 inline-block text-xs font-bold tracking-wide text-white">CREATE A NAME →</span>
            </Link>
            <Link to="/merch" className="group bg-surface p-6 transition hover:bg-black">
              <p className="text-[10px] tracking-widest text-faint">04 · DROP 001</p>
              <h3 className="mt-2 font-display text-2xl transition group-hover:text-pink">The Merch Room</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Explore the first Kage no Tsumi streetwear concept. Available soon.</p>
              <span className="mt-5 inline-block text-xs font-bold tracking-wide text-white">VIEW THE DROP →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px bg-line sm:grid-cols-3">
          <div className="bg-surface p-8 text-center">
            <div className="font-display text-5xl font-light text-pink">{sinCount}</div>
            <div className="mt-2 text-[11px] tracking-wider text-muted">KNOWN MARKS</div>
          </div>
          <div className="bg-surface p-8 text-center">
            <div className="font-display text-5xl font-light">16</div>
            <div className="mt-2 text-[11px] tracking-wider text-muted">AGE OF DEPARTURE</div>
          </div>
          <div className="bg-surface p-8 text-center">
            <div className="font-display text-5xl font-light">∞</div>
            <div className="mt-2 text-[11px] tracking-wider text-muted">STORY STILL OPEN</div>
          </div>
        </div>
      </section>

      {/* Character quotes */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-7">
        <div className="grid gap-8 md:grid-cols-2">
          <blockquote className="border border-line bg-surface p-8">
            <p className="font-display text-2xl font-light italic leading-snug">
              “The shadow does not follow me. It waits for me to catch up.”
            </p>
          </blockquote>
          <blockquote className="border border-line bg-surface p-8">
            <p className="font-display text-2xl font-light italic leading-snug">
              “If you hear my name, the story has already ended.”
            </p>
          </blockquote>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[11px] tracking-wider text-muted">
            11:13 PM · THE HOUR OF SHADOWS
          </p>
          <p className="mt-3 max-w-xl mx-auto text-sm text-faint">
            He speaks little, feels deeply, and protects the innocent in secret.
            If you see his shadow, it is already too late.
          </p>
        </div>
      </section>

      {/* The Kit — apps under the name */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-7">
          <p className="text-[11px] font-semibold tracking-wider text-pink">THE KIT</p>
          <h2 className="font-display mt-2 text-3xl font-light sm:text-4xl">
            One name. Every build.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted leading-relaxed">
            Not random side projects — tools and stories shipped under the same shadow.
            Practical where it needs to be, narrative where it counts.
          </p>

          <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="https://kagedeck.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-surface p-8 transition hover:bg-black"
            >
              <div className="text-[10px] tracking-widest text-faint">LIVE · UTILITY</div>
              <div className="mt-2 font-display text-2xl group-hover:text-pink transition">Kage Deck</div>
              <p className="mt-3 text-sm text-muted leading-relaxed">Session companion — music and loops that run while you play. Quiet support for the grind.</p>
              <div className="mt-4 text-xs font-bold tracking-wide text-white">OPEN →</div>
            </a>

            <Link to="/ign" className="group bg-surface p-8 transition hover:bg-black">
              <div className="text-[10px] tracking-widest text-faint">LIVE · GAMING</div>
              <div className="mt-2 font-display text-2xl group-hover:text-pink transition">IGN Generator</div>
              <p className="mt-3 text-sm text-muted leading-relaxed">Pick a role, add your word, get eight names built for how you play. Share it with the squad.</p>
              <div className="mt-4 text-xs font-bold tracking-wide text-white">ROLL NAMES →</div>
            </Link>

            <Link to="/hub" className="group bg-surface p-8 transition hover:bg-black">
              <div className="text-[10px] tracking-widest text-faint">LIVE · STORY</div>
              <div className="mt-2 font-display text-2xl group-hover:text-pink transition">Story Hub</div>
              <p className="mt-3 text-sm text-muted leading-relaxed">The lore side of the name — chapters of the shadow left behind after every sin. Read, then write your own.</p>
              <div className="mt-4 text-xs font-bold tracking-wide text-white">READ →</div>
            </Link>

            <div className="bg-surface p-8 opacity-70">
              <div className="text-[10px] tracking-widest text-faint">COMING · GAMING</div>
              <div className="mt-2 font-display text-2xl text-muted">Next build</div>
              <p className="mt-3 text-sm text-faint leading-relaxed">Gaming tools and experiments, wired here as they ship. When it carries, you'll see it.</p>
              <div className="mt-4 text-xs font-bold tracking-wide text-faint">NO CAP. JUST CARRY.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
