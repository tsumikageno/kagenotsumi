export default function Merch() {
  return (
    <div className="min-h-[calc(100vh-140px)]">
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(242,198,212,0.12),transparent_58%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-7 sm:py-24">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-pink">KAGE NO TSUMI · THE FIRST DROP</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-5xl font-light leading-none sm:text-7xl">Merch.</h1>
            <span className="border border-pink/40 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-pink">COMING SOON</span>
          </div>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            A small collection built around the mindset behind the name. No loud branding.
            No unnecessary extras. Just something worth carrying.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:py-20">
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden border border-line bg-[#080808] p-8 sm:min-h-[480px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(255,255,255,0.07),transparent_58%)]" />
          <div className="relative flex aspect-[4/5] w-full max-w-[330px] flex-col items-center justify-center border border-dashed border-white/20 bg-[#0d0d0e] px-6 text-center">
            <span className="text-[10px] tracking-[0.3em] text-faint">DROP 001</span>
            <div className="mt-6 h-px w-10 bg-pink/60" />
            <p className="mt-6 font-display text-3xl italic text-muted">Design preview</p>
            <p className="mt-3 max-w-[190px] text-[10px] leading-relaxed tracking-wider text-faint">
              OFFICIAL ARTWORK WILL BE ADDED HERE
            </p>
            <div className="mt-8 border border-line px-4 py-2 text-[9px] tracking-[0.22em] text-muted">ARTWORK IN PROGRESS</div>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold tracking-[0.25em] text-pink">DROP 001 · THE STATEMENT TEE</p>
          <h2 className="font-display mt-4 text-4xl font-light leading-tight sm:text-5xl">No cap.<br />Just carry.</h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
            The first concept keeps it simple: a small KAGE NO TSUMI mark on the chest,
            with NO CAP. JUST CARRY. taking the full back. Quiet from the front.
            Unmistakable from behind.
          </p>

          <div className="mt-8 border-y border-line">
            <div className="flex items-center justify-between gap-4 py-4">
              <span className="text-[10px] tracking-[0.2em] text-faint">GARMENT</span>
              <span className="text-xs text-white">Black oversized tee</span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="text-[10px] tracking-[0.2em] text-faint">PRINT</span>
              <span className="text-xs text-white">Off-white typography</span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="text-[10px] tracking-[0.2em] text-faint">STATUS</span>
              <span className="text-xs font-semibold tracking-wide text-pink">AVAILABLE SOON</span>
            </div>
          </div>

          <p className="mt-7 text-xs leading-relaxed text-faint">
            This is a preview of the concept, not a live store. Product artwork, pricing,
            sizing, and ordering details will be shared when the drop is ready.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-12 text-center sm:px-7 sm:py-16">
          <p className="font-display text-3xl font-light italic sm:text-4xl">NO CAP. JUST CARRY.</p>
          <p className="mt-3 text-[10px] tracking-[0.25em] text-faint">KAGE NO TSUMI · DROP 001 · IN THE WORKS</p>
        </div>
      </section>
    </div>
  )
}
