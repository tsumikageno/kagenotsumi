import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  AtSign,
  BookOpen,
  Camera,
  MessageCircle,
  Mail,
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
  { label: 'Instagram', href: 'https://www.instagram.com/kagenotsumi666/', icon: Camera },
  { label: 'Threads', href: 'https://www.threads.com/@kagenotsumi666', icon: AtSign },
  { label: 'X', href: 'https://x.com/kagenotsumi', icon: X },
  { label: 'Discord', href: 'https://discord.gg/YhYgEdKet', icon: MessageCircle },
  { label: 'Telegram', href: 'https://t.me/kagenotsumi', icon: Send },
]

const emailSubject = 'Kage no Tsumi — Order / Inquiry'
const emailBody = "Hello Kage no Tsumi,\n\nI'm reaching out about: (Order / General Inquiry)\n\nMessage:\n\n\nThank you."
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=tsumikageno%40gmail.com&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
const mailtoUrl = `mailto:tsumikageno@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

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

        <div className="mt-7 flex flex-col items-center text-center">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-pink/40 bg-pink/5 px-5 py-3 text-[10px] font-semibold tracking-[0.18em] text-pink transition hover:border-pink hover:bg-pink/10"
          >
            <Mail size={14} aria-hidden="true" />
            CONTACT / PLACE AN ORDER
            <ArrowUpRight size={11} aria-hidden="true" />
          </a>
          <p className="mt-3 text-[10px] text-muted">
            Orders and inquiries: <a href={mailtoUrl} className="transition hover:text-pink">tsumikageno@gmail.com</a>
          </p>
          <p className="mt-2 text-[9px] text-faint">
            Opens a pre-filled Gmail message. <a href={mailtoUrl} className="underline underline-offset-2 transition hover:text-pink">Use your email app instead</a>.
          </p>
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
