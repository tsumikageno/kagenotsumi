import { Link } from 'react-router-dom'
import { ArrowLeft, Home, SearchX } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[65vh] items-center justify-center overflow-hidden border-b border-line px-5 py-20 sm:px-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,234,242,0.08),transparent_58%)]" />
      <div className="relative mx-auto w-full max-w-2xl text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center border border-pink/30 bg-pink/5 text-pink">
          <SearchX size={23} strokeWidth={1.4} aria-hidden="true" />
        </div>
        <p className="mt-7 text-[10px] font-semibold tracking-[0.28em] text-pink">KAGE NO TSUMI · LOST IN THE SHADOW</p>
        <p className="mt-4 font-display text-8xl font-light leading-none text-pink sm:text-9xl">404</p>
        <h1 className="mt-5 font-display text-3xl font-light sm:text-4xl">This page doesn't exist.</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          Looks like this path disappeared into the shadows. The page may have moved, or the link may be wrong.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="inline-flex items-center justify-center gap-2 bg-pink px-6 py-3 text-[10px] font-bold tracking-[0.16em] text-black transition hover:bg-white">
            <Home size={14} aria-hidden="true" />
            BACK TO HOME
          </Link>
          <Link to="/hub" className="inline-flex items-center justify-center gap-2 border border-line px-6 py-3 text-[10px] font-bold tracking-[0.16em] text-white transition hover:border-pink hover:text-pink">
            <ArrowLeft size={14} aria-hidden="true" />
            ENTER THE STORY HUB
          </Link>
        </div>
        <p className="mt-10 text-[9px] tracking-[0.22em] text-faint">NO CAP. JUST CARRY.</p>
      </div>
    </section>
  )
}
