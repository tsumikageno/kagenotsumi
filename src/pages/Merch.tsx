export default function Merch() {
  return (
    <div className="min-h-[calc(100vh-140px)]">
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,234,242,0.14),transparent_58%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-7 sm:py-24">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#FFEAF2]">KAGE NO TSUMI · THE FIRST DROP</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-5xl font-light leading-none sm:text-7xl">Merch.</h1>
            <span className="border border-[#FFEAF2]/50 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-[#FFEAF2]">COMING SOON</span>
          </div>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            A small collection built around the mindset behind the name. No loud branding.
            No unnecessary extras. Just something worth carrying.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:py-20">
        <div className="overflow-hidden border border-line bg-[#080808]">
          <img
            src="/merch/drop-001-preview.webp"
            alt="Drop 001 black oversized Kage no Tsumi T-shirt, with KAGE NO TSUMI on the front chest, a small 影 signature near the hem, and NO CAP. JUST CARRY. across the back in pink lettering."
            className="block h-auto w-full"
          />
          <p className="border-t border-white/10 px-4 py-3 text-center text-[9px] tracking-[0.24em] text-[#FFEAF2]/80">
            DROP 001 · DESIGN PREVIEW
          </p>
        </div>

        <div>
          <p className="text-[10px] font-semibold tracking-[0.25em] text-[#FFEAF2]">DROP 001 · THE STATEMENT TEE</p>
          <h2 className="font-display mt-4 text-4xl font-light leading-tight sm:text-5xl">NO CAP.<br />JUST CARRY.</h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
            The first drop keeps it simple: a small KAGE NO TSUMI chest mark, a quiet 影
            signature near the hem, and NO CAP. JUST CARRY. across the back.
            Quiet from the front. Unmistakable from behind.
          </p>

          <div className="mt-8 border-y border-line">
            <div className="flex items-center justify-between gap-4 py-4">
              <span className="text-[10px] tracking-[0.2em] text-faint">GARMENT</span>
              <span className="text-xs text-white">Black oversized tee</span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="text-[10px] tracking-[0.2em] text-faint">PRINT COLOR</span>
              <span className="flex items-center gap-2 text-xs text-white">
                <span className="h-3 w-3 border border-white/20 bg-[#FFEAF2]" />
                #FFEAF2
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="text-[10px] tracking-[0.2em] text-faint">STATUS</span>
              <span className="text-xs font-semibold tracking-wide text-[#FFEAF2]">AVAILABLE SOON</span>
            </div>
          </div>

          <p className="mt-7 text-xs leading-relaxed text-faint">
            This is a design preview, not a live store. Pricing, sizing, and ordering details
            will be shared when the drop is ready.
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
