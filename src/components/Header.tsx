import { Link, NavLink } from 'react-router-dom'

const navClass = ({ isActive }: { isActive: boolean }) =>
  `transition hover:text-white ${isActive ? 'text-pink' : 'text-muted'}`

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-7">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img src="/profile.jpg" alt="Kage no Tsumi" className="h-9 w-9 rounded-full border border-line object-cover" />
          <span>
            <span className="block text-[11px] font-semibold tracking-wider text-pink">KAGE NO TSUMI</span>
            <span className="mt-1 block text-[10px] tracking-widest text-muted">NO CAP. JUST CARRY.</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2 text-[10px] tracking-wide sm:gap-x-6 sm:text-[11px]">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/ign" className={navClass}>IGN Generator</NavLink>
          <NavLink to="/hub" className={navClass}>Story Hub</NavLink>
          <NavLink to="/merch" className={navClass}>Merch</NavLink>
          <a href="https://kagedeck.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-muted transition hover:text-white">Kage Deck</a>
          <Link to="/write" className="border border-white/30 px-3 py-2 font-bold tracking-wide text-white transition hover:border-white hover:bg-white hover:text-black sm:px-4">WRITE</Link>
        </nav>
      </div>
    </header>
  )
}
