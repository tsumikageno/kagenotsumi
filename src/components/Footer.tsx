import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  AtSign,
  BookOpen,
  Instagram,
  MessageCircle,
  Send,
  Shirt,
  UserRound,
  WandSparkles,
  X,
} from 'lucide-react'

const pages = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about', icon: UserRound },
  { label: 'IGN Generator', to: '/ign', icon: WandSparkles },
  { label: 'Story Hub', to: '/hub', icon: BookOpen },
  { label: 'Merch', to: '/merch', icon: Shirt },
  { label: 'Write', to: '/write' },
]

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/kagenotsumi666/', icon: Instagram },
  { label: 'Threads', href: 'https://www.threads.com/@kagenotsumi666', icon: AtSign },
  { label: 'X', href: 'https://x.com/kagenotsumi', icon: X },
  { label: 'Discord', href: 'https://discord.gg/YhYgEdKet', icon: MessageCircle },
  { label: 'Telegram', href: 'https://t.me/kagenotsumi', icon: Send },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#050505]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-7">
        <div className="text-center">
          <p className="font-display text-lg text-faint italic">
            “I am not a killer. I am the sin you left behind.”
          </p>
          <p className="mt-4 text-[10px] tracking-widest text-muted">
            KAGE NO TSUMI · SHADOW SIN · A STORY STILL BEING WRITTEN
          </p>
        </div>

        <div className="mt-9 border-y border-line py-6">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {pages.map((page) => (
              <Link
                key={page.label}
                to={page.to}
                className="text-[10px] font-semibold tracking-[0.16em] text-muted transition hover:text-pink"
              >
                {page.label.toUpperCase()}
              </Link>
            ))}
            <a
              href="https://kagedeck.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.16em] text-muted transition hover:text-pink"
            >
              KAGE DECK <ArrowUpRight size={11} />
            </a>
          </nav>
        </div>

        <nav aria-label="Social links" className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Kage no Tsumi on ${social.label}`}
                className="group inline-flex items-center gap-2 text-muted transition hover:text-pink"
              >
                <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                <span className="text-[10px] tracking-[0.12em]">{social.label.toUpperCase()}</span>
                <ArrowUpRight size={10} className="opacity-40 transition group-hover:opacity-100" aria-hidden="true" />
              </a>
            )
          })}
        </nav>

        <p className="mt-8 text-center text-[9px] tracking-[0.2em] text-faint">
          NO CAP. JUST CARRY.
        </p>
      </div>
    </footer>
  )
}
