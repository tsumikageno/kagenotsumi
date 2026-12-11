import { useState } from 'react'
import { ArrowDown, ArrowUpRight, BookOpen, Copy, Gamepad2, Music2, PenLine, Sparkles, Swords } from 'lucide-react'
import { Link } from 'react-router-dom'

const principles = [
  {
    number: '01',
    title: 'Grind quiet.',
    body: 'The work happens between games. No announcement, no spotlight. Just another session, another page, another build — done while Selena is still dancing on the side.',
  },
  {
    number: '02',
    title: 'Carry loud.',
    body: 'Quiet does not mean small. When it is time to play, the result speaks. The hub is built the same way: useful first, loud only when it earns it.',
  },
  {
    number: '03',
    title: 'No cap.',
    body: 'No fake studio bio. No borrowed story. One player, one shadow name, one rule. If it is on this hub, it was built for real play.',
  },
]

const projects = [
  {
    icon: Music2,
    number: '01 / LISTEN',
    name: 'Kage Deck',
    description: 'A session companion for music and loops that stay with you while you play.',
    to: 'https://kagedeck.vercel.app/',
    external: true,
    action: 'Open Kage Deck',
  },
  {
    icon: Sparkles,
    number: '02 / NAME',
    name: 'IGN Generator',
    description: 'Build a name around your role and playstyle. Tank, Mage, Jungler — make it yours.',
    to: '/ign',
    action: 'Generate a name',
  },
  {
    icon: BookOpen,
    number: '03 / READ',
    name: 'Story Hub',
    description: 'Chapters from the shadow left behind after every sin. Read the lore, then add your own.',
    to: '/hub',
    action: 'Enter the story',
  },
  {
    icon: PenLine,
    number: '04 / WRITE',
    name: 'Write',
    description: 'Leave a mark of your own. The story is still being written.',
    to: '/write',
    action: 'Write a chapter',
  },
]

const socials = [
  { name: 'Instagram', detail: '@kagenotsumi666', href: 'https://www.instagram.com/kagenotsumi666/' },
  { name: 'Threads', detail: '@kagenotsumi666', href: 'https://www.threads.com/@kagenotsumi666' },
  { name: 'X', detail: '@kagenotsumi', href: 'https://x.com/kagenotsumi' },
  { name: 'Telegram', detail: '@kagenotsumi', href: 'https://t.me/kagenotsumi' },
  { name: 'Discord', detail: 'Join the server', href: 'https://discord.gg/YhYgEdKet' },
]

export default function About() {
  const [copiedField, setCopiedField] = useState<string | null>(null)

  async function copyProfileValue(field: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 1800)
    } catch {
      setCopiedField('unavailable')
    }
  }

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(242,198,212,0.12),transparent_48%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-7 sm:py-28 lg:grid-cols-[1.45fr_0.75fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-pink">
              <Swords size={14} /> THE PERSON BEHIND THE SHADOW
            </p>
            <h1 className="font-display glow-heading mt-6 max-w-4xl text-6xl font-light leading-[0.88] tracking-tight sm:text-8xl lg:text-[7.5rem]">
              About —
              <br />
              just a Selena main
              <br />
              <em className="text-pink">building a hub.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              Started as one Selena main who wanted a place to play, listen, and write.
              So I built it. Kage no Tsumi is the shadow name. The rule is simple: NO CAP. JUST CARRY.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {['ONE PLAYER', 'ONE SHADOW NAME', 'ONE RULE'].map((item) => (
                <span key={item} className="rounded-full border border-line px-3 py-2 text-[9px] font-bold tracking-[0.18em] text-muted">
                  {item}
                </span>
              ))}
            </div>
            <a href="#origin" className="mt-12 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-pink transition hover:text-white">
              SCROLL TO THE STORY <ArrowDown size={14} />
            </a>
          </div>

          <aside className="border border-line bg-surface p-7 sm:p-8">
            <p className="text-[10px] font-bold tracking-[0.22em] text-pink">THE SHORT VERSION</p>
            <p className="font-display mt-5 text-3xl leading-snug text-white sm:text-4xl">
              “This hub is for anyone who grinds quiet and carries loud.”
            </p>
            <p className="mt-5 text-sm leading-7 text-muted">
              Not a studio. Not a team. A place made in between games, for people who play the same way —
              quiet in the lobby, loud on the map.
            </p>
            <div className="mt-8 space-y-4 border-t border-line pt-6 text-[10px] tracking-[0.16em]">
              <div className="flex justify-between gap-4"><span className="text-faint">SHADOW NAME</span><span className="text-white">KAGE NO TSUMI</span></div>
              <div className="flex justify-between gap-4"><span className="text-faint">MAIN</span><span className="text-white">SELENA</span></div>
              <div className="flex justify-between gap-4"><span className="text-faint">STATUS</span><span className="text-pink">STILL IN PROGRESS</span></div>
            </div>
          </aside>
        </div>
      </section>

      <section id="origin" className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-7 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-[10px] font-bold tracking-[0.24em] text-pink">THE ORIGIN</p>
          <h2 className="font-display mt-5 text-5xl font-light leading-[0.98] sm:text-6xl">
            It started with a game open <em className="text-pink">on the side.</em>
          </h2>
        </div>
        <div className="space-y-5 text-sm leading-7 text-muted sm:text-base sm:leading-8">
          <p>No big launch plan. No team meeting. Just a player who wanted one place to keep everything together — the music for a session, a name for a squad, and a story that did not fit in a match lobby.</p>
          <p>That is what this hub is. Tools and stories shipped under the same shadow. Practical where it needs to be, narrative where it counts.</p>
          <p className="border-l-2 border-pink pl-5 text-white">Behind the handle is a story world too: he is not a hero, not a villain — the shadow left behind after every sin.</p>
        </div>
      </section>

      <section aria-label="Lines from the story" className="mx-auto grid max-w-6xl gap-px border-y border-line bg-line sm:grid-cols-2">
        <blockquote className="bg-surface p-8 sm:p-12">
          <p className="font-display text-3xl italic leading-snug text-white sm:text-4xl">“The shadow does not follow me. It waits for me to catch up.”</p>
        </blockquote>
        <blockquote className="bg-surface p-8 sm:p-12">
          <p className="font-display text-3xl italic leading-snug text-white sm:text-4xl">“If you hear my name, the story has already ended.”</p>
        </blockquote>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-7 sm:py-28">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.24em] text-pink">THE HUB</p>
            <h2 className="font-display mt-3 text-5xl font-light sm:text-6xl">One name. Every build.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted">Not random side projects. Four ways into the same world — listen, name, read, and write.</p>
        </div>
        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
          {projects.map((project) => {
            const Icon = project.icon
            const content = (
              <>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-line bg-black text-pink"><Icon size={19} /></span>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-faint">{project.number}</span>
                </div>
                <h3 className="font-display mt-8 text-3xl text-white">{project.name}</h3>
                <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-muted">{project.description}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-pink">
                  {project.action.toUpperCase()} <ArrowUpRight size={14} />
                </span>
              </>
            )
            return project.external ? (
              <a key={project.name} href={project.to} target="_blank" rel="noopener noreferrer" className="group bg-surface p-7 transition-colors hover:bg-[#101012] sm:p-9">{content}</a>
            ) : (
              <Link key={project.name} to={project.to} className="group bg-surface p-7 transition-colors hover:bg-[#101012] sm:p-9">{content}</Link>
            )
          })}
        </div>
      </section>

      <section id="selena" className="mx-auto grid max-w-6xl overflow-hidden border border-line bg-surface lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-between border-b border-line p-8 sm:p-12 lg:border-b-0 lg:border-r">
          <div>
            <p className="text-[10px] font-bold tracking-[0.24em] text-pink">THE MAIN · MLBB</p>
            <h2 className="font-display mt-5 text-6xl font-light leading-[0.9] sm:text-7xl">Selena,<br /><em className="text-pink">trap queen.</em></h2>
          </div>
          <p className="font-display mt-12 text-2xl italic leading-snug text-white">“He speaks little, feels deeply, and protects the innocent in secret.”</p>
        </div>
        <div className="p-8 sm:p-12">
          <div className="flex items-center gap-3 text-pink"><Gamepad2 size={17} /><span className="text-[10px] font-bold tracking-[0.2em]">THE REASON THE HUB EXISTS</span></div>
          <p className="mt-6 text-sm leading-7 text-muted sm:text-base sm:leading-8">Selena is the main hero here — in Mobile Legends: Bang Bang. She is the reason the hub exists the way it does: a page you can keep open in your browser, even while gaming, with Selena dancing while you play her.</p>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">Set traps in MLBB. Set up tools in real life. Same patience, same timing, same carry.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="bg-black px-3 py-2 text-[9px] font-bold tracking-[0.14em]">TRAP QUEEN BY DAY</span>
            <span className="bg-black px-3 py-2 text-[9px] font-bold tracking-[0.14em]">HUB BUILDER BY NIGHT</span>
          </div>

          <div className="mt-10 border-t border-line pt-7">
            <p className="text-[10px] font-bold tracking-[0.2em] text-pink">MLBB PLAYER CARD</p>
            <p className="mt-2 font-display text-2xl italic text-white">NO CAP. JUST CARRY.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                { field: 'ign', label: 'IN-GAME NAME', value: 'No cap. Just Carry.' },
                { field: 'id', label: 'PLAYER ID · SERVER', value: '1992328694 (17059)' },
              ].map((item) => (
                <div key={item.field} className="flex min-w-0 items-center justify-between gap-3 border border-line bg-black p-4">
                  <span className="min-w-0">
                    <span className="block text-[9px] font-bold tracking-[0.16em] text-faint">{item.label}</span>
                    <span className="mt-2 block break-all font-mono text-sm text-white">{item.value}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => copyProfileValue(item.field, item.value)}
                    className="inline-flex shrink-0 items-center gap-2 border border-line px-3 py-2 text-[9px] font-bold tracking-[0.12em] text-pink transition hover:border-pink/60 hover:text-white"
                    aria-label={`Copy ${item.label.toLowerCase()}`}
                  >
                    <Copy size={13} /> {copiedField === item.field ? 'COPIED' : 'COPY'}
                  </button>
                </div>
              ))}
            </div>
            {copiedField === 'unavailable' && <p role="status" className="mt-3 text-xs text-muted">Clipboard access is unavailable in this browser.</p>}
          </div>
        </div>
      </section>

      <section id="code" className="mx-auto max-w-6xl px-5 py-20 sm:px-7 sm:py-28">
        <p className="text-[10px] font-bold tracking-[0.24em] text-pink">THE CODE</p>
        <h2 className="font-display mt-3 text-5xl font-light sm:text-6xl">Three lines. One way of playing.</h2>
        <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
          {principles.map((item) => (
            <article key={item.number} className="bg-surface p-7 sm:p-9">
              <p className="text-[10px] tracking-[0.2em] text-pink">{item.number}</p>
              <h3 className="font-display mt-8 text-3xl text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="connect" className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-7 sm:py-20 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[0.24em] text-pink">FIND THE SHADOW</p>
            <h2 className="font-display mt-4 text-5xl font-light sm:text-6xl">Stay connected.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted">Follow the builds, catch the updates, or come hang out with the community. Pick your corner.</p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {socials.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-line bg-black p-5 transition hover:border-pink/60 hover:bg-[#101012]">
                <span><span className="block text-sm font-semibold text-white">{social.name}</span><span className="mt-1 block text-xs text-muted">{social.detail}</span></span>
                <ArrowUpRight size={16} className="text-pink" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-28">
        <p className="font-display text-3xl italic leading-snug text-white sm:text-5xl">“I am not a killer. I am the sin you left behind.”</p>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-muted">If you grind quiet and carry loud too, you already know this place. Welcome to the shadow.</p>
        <Link to="/hub" className="mt-8 inline-flex items-center gap-2 bg-white px-6 py-3 text-[10px] font-bold tracking-[0.18em] text-black transition hover:bg-pink">ENTER THE STORY <ArrowUpRight size={14} /></Link>
      </section>
    </div>
  )
}
