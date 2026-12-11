import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-7">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/profile.jpg"
            alt="Kage no Tsumi"
            className="h-9 w-9 rounded-full border border-line object-cover"
          />
          <div>
            <div className="text-[11px] font-semibold tracking-wider text-pink">
              KAGE NO TSUMI
            </div>
            <div className="text-[10px] tracking-widest text-muted">
              NO CAP, JUST CARRY
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-[11px] tracking-wide text-muted sm:gap-7">
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>
          <Link to="/ign" className="hover:text-white transition">
            IGN Generator
          </Link>
          <Link to="/hub" className="hover:text-white transition">
            Story Hub
          </Link>
          <a
            href="https://kagedeck.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            Kage Deck
          </a>
          <Link
            to="/write"
            className="border border-white/30 px-4 py-2 font-bold tracking-wide text-white transition hover:border-white hover:bg-white hover:text-black"
          >
            WRITE
          </Link>
        </nav>
      </div>
    </header>
  )
}
