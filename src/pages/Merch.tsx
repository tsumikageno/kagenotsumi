import { ArrowUpRight, Mail } from 'lucide-react'

const emailSubject = 'Kage no Tsumi — Drop 001 Inquiry'
const emailBody = "Hello Kage no Tsumi,\n\nI'm interested in Drop 001. Please let me know when it becomes available.\n\nThank you."
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=tsumikageno%40gmail.com&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
const mailtoUrl = `mailto:tsumikageno@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

const designDetails = [
  { number: '01', label: 'THE FRONT', title: 'Quiet by design.', description: 'A restrained KAGE NO TSUMI chest mark. Nothing more needs to be said.' },
  { number: '02', label: 'THE BACK', title: 'Carry it loud.', description: 'NO CAP. JUST CARRY. — the statement that defines the first drop.' },
  { number: '03', label: 'THE SIGNATURE', title: 'A mark of its own.', description: 'A small 影 detail near the hem, kept subtle and close.' },
]

export default function Merch() {
  return (
    <div className="min-h-[calc(100vh-140px)]">
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,234,242,0.13),transparent_58%)]" />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:px-7 sm:pb-16 sm:pt-24">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold tracking-[0.25em] text-[#FFEAF2]">
            <span>KAGE NO TSUMI</span><span className="text-faint">/</span><span>THE FIRST DROP</span>
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-display text-5xl font-light leading-none sm:text-7xl">Drop 001.</h1>
                <span className="mb-1 border border-[#FFEAF2]/50 px-3 py-1.5 text-[9px] font-bold tracking-[0.2em] text-[#FFEAF2]">COMING SOON</span>
              </div>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                The first piece. Built around a simple idea: keep the front quiet,
                make the message count, and carry it with intention.
              </p>
            </div>
            <p className="font-display text-2xl italic text-white/70 sm:text-3xl">NO CAP. JUST CARRY.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-9 px-5 py-10 sm:px-7 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14">
        <figure className="min-w-0 overflow-hidden border border-white/10 bg-[#f2f0ef]">
          <img
            src="/merch/drop-001-preview.webp"
            alt="Drop 001 black oversized T-shirt shown from the front and back. The front has a small KAGE NO TSUMI chest print and a 影 mark near the hem; the back reads NO CAP. JUST CARRY. in pale pink."
            className="block h-auto w-full"
            fetchPriority="high"
          />
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-black/10 bg-[#f2f0ef] px-4 py-3 text-[9px] font-semibold tracking-[0.18em] text-black/60 sm:px-5">
            <span>FRONT & BACK VIEW</span><span>DROP 001 · DESIGN PREVIEW</span>
          </figcaption>
        </figure>

        <div className="lg:py-5">
          <p className="text-[10px] font-semibold tracking-[0.25em] text-[#FFEAF2]">THE STATEMENT TEE</p>
          <h2 className="font-display mt-4 text-4xl font-light leading-[0.98] sm:text-5xl">NO CAP.<br />JUST CARRY.</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            A black oversized tee with a minimal front and a back that speaks for itself.
            The print stays in our soft pink signature tone, <span className="text-white">#FFEAF2</span>.
            No extra noise. No unnecessary details.
          </p>

          <div className="mt-8 border-y border-line">
            <div className="flex items-center justify-between gap-4 py-4">
              <span className="text-[9px] tracking-[0.2em] text-faint">GARMENT</span><span className="text-xs text-white">Black oversized tee</span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="text-[9px] tracking-[0.2em] text-faint">PRINT TONE</span>
              <span className="flex items-center gap-2 text-xs text-white"><span className="h-3 w-3 border border-white/20 bg-[#FFEAF2]" />#FFEAF2</span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line py-4">
              <span className="text-[9px] tracking-[0.2em] text-faint">AVAILABILITY</span><span className="text-xs font-semibold tracking-wide text-[#FFEAF2]">COMING SOON</span>
            </div>
          </div>

          <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-full items-center justify-center gap-3 border border-[#FFEAF2]/60 bg-[#FFEAF2] px-5 py-4 text-[10px] font-bold tracking-[0.18em] text-black transition hover:border-[#FFEAF2] hover:bg-transparent hover:text-[#FFEAF2] sm:w-auto">
            <Mail size={14} aria-hidden="true" />ASK ABOUT DROP 001<ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <p className="mt-3 text-[10px] leading-relaxed text-faint">
            Interested early? Send us a note at{' '}
            <a href={mailtoUrl} className="text-muted underline decoration-white/30 underline-offset-4 transition hover:text-[#FFEAF2]">tsumikageno@gmail.com</a>.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-[#080808]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-7 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div><p className="text-[9px] font-semibold tracking-[0.25em] text-[#FFEAF2]">DESIGN NOTES</p><h2 className="font-display mt-3 text-3xl font-light sm:text-4xl">Every mark has a place.</h2></div>
            <p className="max-w-xs text-xs leading-relaxed text-muted">Three details. One statement. Nothing added just to fill the space.</p>
          </div>
          <div className="mt-8 grid gap-0 border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-white/10">
            {designDetails.map((detail) => (
              <article key={detail.number} className="py-6 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <p className="text-[9px] tracking-[0.2em] text-faint">{detail.number} / {detail.label}</p>
                <h3 className="font-display mt-4 text-2xl font-light text-white">{detail.title}</h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">{detail.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 text-center sm:px-7 sm:py-16">
        <p className="text-[9px] font-semibold tracking-[0.25em] text-[#FFEAF2]">NOT A STORE. NOT YET.</p>
        <p className="font-display mt-4 text-3xl font-light italic sm:text-4xl">The first drop is taking shape.</p>
        <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-muted">
          This page is a preview of the design. Pricing, sizing, production, and ordering
          details will be announced once Drop 001 is ready.
        </p>
        <p className="mt-7 text-[10px] tracking-[0.22em] text-faint">KAGE NO TSUMI · DROP 001 · IN THE WORKS</p>
      </section>
    </div>
  )
}
