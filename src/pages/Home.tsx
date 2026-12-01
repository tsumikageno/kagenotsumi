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
          <div className="flex flex-col items-start gap-10 md:flex-row md:items-end md:gap-12">
            {/* Profile portrait */}
            <div className="shrink-0">
              <div className="relative border border-line bg-black shadow-[0_0_70px_rgba(242,198,212,0.18),0_0_120px_rgba(255,255,255,0.10)]">
                <img
                  src="/profile.jpg"
                  alt="Official portrait of Kage no Tsumi"
                  className="block h-auto w-full max-w-[280px] object-contain sm:max-w-[320px]"
                />
                <div className="absolute bottom-0 left-0 right-0 border-t border-line bg-black/80 px-4 py-2 text-center">
                  <p className="text-[10px] tracking-wider text-pink">
                    OFFICIAL PORTRAIT · KAGE NO TSUMI
                  </p>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold tracking-wider text-pink">
                KAGE NO TSUMI · SHADOW SIN
              </p>
              <h1 className="font-display glow-heading mt-3 text-5xl font-light leading-[0.95] sm:text-7xl">
                Kage no Tsumi
              </h1>
              <p className="mt-3 font-display text-2xl font-light italic text-muted sm:text-3xl">
                Shadow Sin
              </p>
              <p className="mt-6 text-muted leading-relaxed">
                He is not a hero. He is not a villain. He is the shadow left behind after every sin.
              </p>
              <p className="mt-3 text-faint text-sm leading-relaxed">
                His story is not about becoming good. It is about whether a boy made of sins can still find light.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/hub"
                  className="bg-white px-6 py-3 text-xs font-bold tracking-wide text-black transition hover:bg-pink"
                >
                  READ THE STORIES
                </Link>
                <Link
                  to="/write"
                  className="border border-white/30 px-6 py-3 text-xs font-bold tracking-wide text-white transition hover:border-white"
                >
                  WRITE NEW CHAPTER
                </Link>
              </div>
            </div>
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
    </div>
  )
}
