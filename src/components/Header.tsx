import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navClass = ({ isActive }: { isActive: boolean }) =>
  `transition hover:text-white ${isActive ? 'text-pink' : 'text-muted'}`

const links = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'IGN Generator', to: '/ign' },
  { label: 'Library Converter', to: '/nook-library-converter' },
  { label: 'Prompt Builder', to: '/prompt-builder' },
  { label: 'Story Hub', to: '/hub' },
  { label: 'Merch', to: '/merch' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-7 sm:py-4">
        <Link to="/" className="flex min-w-0 shrink items-center gap-3" aria-label="Kage no Tsumi home">
          <img src="/profile.jpg" alt="" className="h-9 w-9 shrink-0 rounded-full border border-line object-cover" />
          <span className="min-w-0">
            <span className="block truncate text-[11px] font-semibold tracking-wider text-pink">KAGE NO TSUMI</span>
            <span className="mt-1 block truncate text-[9px] tracking-[0.16em] text-muted sm:text-[10px] sm:tracking-widest">NO CAP. JUST CARRY.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-[11px] tracking-wide lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
              {link.label}
            </NavLink>
          ))}
          <a href="https://kagedeck.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted transition hover:text-white">
            Nook <ArrowUpRight size={11} aria-hidden="true" />
          </a>
          <Link to="/write" className="border border-white/30 px-4 py-2 font-bold tracking-wide text-white transition hover:border-white hover:bg-white hover:text-black">
            WRITE
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-line text-white transition hover:border-pink hover:text-pink lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-line bg-black px-5 py-4 shadow-2xl lg:hidden sm:px-7"
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {links.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `border-b border-line py-3 text-xs font-semibold tracking-[0.16em] transition hover:text-white ${isActive ? 'text-pink' : 'text-muted'}`
                }
              >
                <span className="mr-3 text-[9px] text-faint">{String(index + 1).padStart(2, '0')}</span>
                {link.label.toUpperCase()}
              </NavLink>
            ))}
            <a
              href="https://kagedeck.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-b border-line py-3 text-xs font-semibold tracking-[0.16em] text-muted transition hover:text-white"
            >
              NOOK <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <Link
              to="/write"
              className="mt-4 border border-white/30 px-4 py-3 text-center text-xs font-bold tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-black"
            >
              WRITE A PAGE
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
