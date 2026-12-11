import { useMemo, useState } from 'react'
import { Copy, Dices, RefreshCw } from 'lucide-react'
import { ROLES, STYLES } from '../components/ignData'
import { ROLE_WORDS, generateNames, copyText } from '../lib/ign'
import type { RoleId, StyleId } from '../lib/ign'

export default function IgnGenerator() {
  const [role, setRole] = useState<RoleId>('Assassin')
  const [style, setStyle] = useState<StyleId>('mlbb')
  const [base, setBase] = useState('Selena')
  const [names, setNames] = useState<string[]>(() => generateNames('Assassin', 'Selena', 'mlbb'))
  const [copied, setCopied] = useState<string | null>(null)
  const [generation, setGeneration] = useState(1)

  const activeRole = useMemo(() => ROLES.find((r) => r.id === role)!, [role])

  const generate = () => {
    setNames(generateNames(role, base, style))
    setGeneration((g) => g + 1)
    setCopied(null)
  }

  const handleRole = (id: RoleId) => {
    setRole(id)
    setNames(generateNames(id, base, style))
    setGeneration((g) => g + 1)
    setCopied(null)
  }

  const handleStyle = (id: StyleId) => {
    setStyle(id)
    setNames(generateNames(role, base, id))
    setGeneration((g) => g + 1)
  }

  return (
    <div className="overflow-x-clip">
      <main className="mx-auto max-w-[1240px] px-4 pb-16 sm:px-6">
        {/* Hero */}
        <section className="grid gap-8 pb-10 pt-8 sm:pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-pink">KAGE NO TSUMI · IGN · 影</p>
            <h1 className="font-display mt-4 text-[clamp(3.2rem,8vw,6.2rem)] font-medium leading-[0.88] tracking-tight">
              Pick a role.
              <br />
              <span className="italic text-pink">Get your name.</span>
            </h1>
            <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-muted">
              Built for any squad. Choose your MLBB role, add a word you like — your hero, your name, anything — and get
              eight names made for how you actually play. No generic random list.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-bold tracking-wider">
                8 NAMES PER ROLL
              </span>
              <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-bold tracking-wider">
                ROLE-BASED
              </span>
              <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-bold tracking-wider">
                1-CLICK COPY
              </span>
            </div>
          </div>

          {/* Generator card - hero */}
          <div className="h-fit rounded-[18px] border border-line bg-surface p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-extrabold tracking-[0.22em]">YOUR BASE</p>
              <span className="text-[11px] text-muted">Optional</span>
            </div>
            <label className="mt-3 block">
              <span className="sr-only">Base word for your IGN</span>
              <input
                value={base}
                onChange={(e) => setBase(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') generate()
                }}
                placeholder="Selena, Kage, Shadow…"
                maxLength={16}
                className="w-full rounded-xl border border-line bg-black px-4 py-3.5 text-[16px] font-bold text-white placeholder:text-[#666] [overflow-wrap:anywhere]"
              />
            </label>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              Leave it blank for a fully random roll, or type a word to anchor every name.
            </p>
            <button
              onClick={generate}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-[13px] font-extrabold tracking-[0.16em] text-black transition hover:bg-pink active:scale-[0.99]"
            >
              <Dices size={18} /> GENERATE AGAIN
            </button>
            <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
              <span>Roll #{generation}</span>
              <span>
                {role} · {STYLES.find((s) => s.id === style)?.name}
              </span>
            </div>
          </div>
        </section>

        {/* Roles */}
        <section aria-label="Choose your role">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none">1 — Choose your role</h2>
            <p className="max-w-[340px] text-[13px] leading-relaxed text-muted">
              Each role has its own word pool. Assassins stay quiet. Tanks hold. Carries talk.
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {ROLES.map((r) => {
              const active = r.id === role
              return (
                <button
                  key={r.id}
                  onClick={() => handleRole(r.id)}
                  aria-pressed={active}
                  className={`group rounded-2xl border p-3 text-left transition sm:p-3.5 ${
                    active ? 'border-pink bg-pink text-black' : 'border-line bg-surface hover:border-white/30'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      active ? 'bg-black text-pink' : 'bg-black/60 text-pink'
                    }`}
                  >
                    {r.icon}
                  </span>
                  <span className="mt-3 block text-[14px] font-extrabold leading-none">{r.id}</span>
                  <span
                    className={`mt-1.5 block text-[9px] font-bold tracking-[0.18em] ${
                      active ? 'text-black/70' : 'text-muted'
                    }`}
                  >
                    {r.tag}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex flex-col gap-1 rounded-2xl border border-line bg-[#0d0d0d] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14px] font-bold">
              {activeRole.id} <span className="mx-1 text-muted">·</span>{' '}
              <span className="font-normal text-muted">{activeRole.desc}</span>
            </p>
            <p className="text-[11px] tracking-wider text-muted">
              WORDS: <span className="text-pink">{ROLE_WORDS[activeRole.id].slice(0, 4).join(' · ')}</span>
            </p>
          </div>
        </section>

        {/* Styles */}
        <section className="mt-10">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none">2 — Pick a style</h2>
          <div className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {STYLES.map((s) => {
              const active = s.id === style
              return (
                <button
                  key={s.id}
                  onClick={() => handleStyle(s.id)}
                  aria-pressed={active}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    active ? 'border-pink bg-[#221418]' : 'border-line bg-surface hover:border-white/30'
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-[15px] font-extrabold">{s.name}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-pink" />}
                  </span>
                  <span className="mt-2 block text-[13px] text-muted [overflow-wrap:anywhere]">{s.hint}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Results */}
        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none">3 — Copy &amp; carry</h2>
              <p className="mt-2 text-[13px] text-muted">Tap copy on the one that feels like you. Roll again for a fresh set.</p>
            </div>
            <button
              onClick={generate}
              className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[12px] font-bold tracking-wider transition hover:bg-surface-2"
            >
              <RefreshCw size={14} /> NEW ROLL
            </button>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {names.map((n, i) => (
              <div
                key={`${n}-${i}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-4 transition hover:border-white/25"
              >
                <div className="min-w-0 flex items-center gap-3">
                  <span className="font-display w-7 shrink-0 text-[22px] italic text-pink">{String(i + 1).padStart(2, '0')}</span>
                  <div className="min-w-0">
                    <p className="truncate text-[17px] font-extrabold leading-tight [overflow-wrap:anywhere] sm:text-[19px]">{n}</p>
                    <p className="mt-0.5 text-[11px] tracking-wider text-muted">
                      {role.toUpperCase()} · {style.toUpperCase()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => copyText(n, () => setCopied(n))}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-bold transition ${
                    copied === n ? 'bg-pink text-black' : 'bg-white text-black hover:bg-pink'
                  }`}
                >
                  <Copy size={14} /> {copied === n ? 'Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
          {copied && (
            <p role="status" className="mt-3 text-[13px] text-pink">
              Copied “{copied}” — paste it in-game.
            </p>
          )}
        </section>

        {/* How it works - compact */}
        <section className="mt-12 grid gap-2 md:grid-cols-3">
          {[
            { t: 'Role first', d: 'Tank, Mage, Jungler — each one pulls from a different pool, so the vibe actually matches.' },
            { t: 'Your word, your name', d: 'Add your hero or name as a base. The generator builds around it, not over it.' },
            { t: 'Made to share', d: 'Send this to your squad. Same tool, different role, different name. Everyone gets their own.' },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-line bg-[#0d0d0d] p-5">
              <h3 className="font-display text-[22px]">{x.t}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{x.d}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
