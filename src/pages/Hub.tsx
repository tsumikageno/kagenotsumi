import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getChapters, type Chapter } from '../lib/storage'

export default function Hub() {
  const [chapters, setChapters] = useState<Chapter[]>([])

  useEffect(() => {
    setChapters(getChapters())
  }, [])

  const officialChapters = chapters.filter((chapter) => chapter.isOfficial)
  const communityChapters = chapters.filter((chapter) => !chapter.isOfficial)

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-7 sm:py-16">
      <header className="relative overflow-hidden border border-line bg-surface px-6 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-pink/5 blur-3xl" />
        <p className="text-[10px] font-semibold tracking-[0.28em] text-pink">
          KAGE NO TSUMI · THE CHRONICLE
        </p>
        <h1 className="font-display glow-heading mt-4 max-w-3xl text-5xl font-light leading-[0.95] sm:text-7xl">
          The Shadow<br />Left Behind
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
          An unfinished chronicle of choices, consequence, and the quiet weight
          a person carries. Enter at the beginning. Leave with a question.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#chapter-1"
            className="bg-white px-5 py-3 text-[10px] font-bold tracking-[0.18em] text-black transition hover:bg-pink"
          >
            ENTER THE CHRONICLE
          </a>
          <span className="text-[10px] tracking-[0.16em] text-faint">
            {officialChapters.length.toString().padStart(2, '0')} OFFICIAL CHAPTERS
          </span>
        </div>
        <div className="mt-10 border-l border-pink/50 pl-4">
          <p className="font-display text-xl italic text-text sm:text-2xl">
            “The shadow does not follow me. It waits for me to catch up.”
          </p>
          <p className="mt-2 text-[9px] tracking-[0.2em] text-faint">A LINE FROM THE CHRONICLE</p>
        </div>
      </header>

      <section className="mt-16" aria-labelledby="chronicle-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] text-pink">I · THE OFFICIAL STORY</p>
            <h2 id="chronicle-heading" className="font-display mt-2 text-3xl font-light sm:text-4xl">
              The Chronicle
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-6 text-muted">
            Read in order. Each chapter adds another piece, never the whole answer.
          </p>
        </div>

        <div className="space-y-3">
          {officialChapters.map((chapter, index) => (
            <article
              id={`chapter-${index + 1}`}
              key={chapter.id}
              className="group border border-line bg-surface transition hover:border-pink/30"
            >
              <details className="group/details">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 px-5 py-6 sm:px-7 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-3xl font-light text-pink/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] tracking-[0.2em] text-faint">
                      {index === 0 ? 'AGE SEVEN · THE KAGE CLAN' : index === 1 ? 'AGE SIXTEEN · THE DEPARTURE' : 'THE COUNT · THE WEIGHT'}
                    </span>
                    <span className="mt-1 block font-display text-2xl font-light text-text sm:text-3xl">
                      {chapter.title}
                    </span>
                  </span>
                  <span className="text-[9px] tracking-[0.18em] text-pink">
                    OFFICIAL
                  </span>
                  <span className="text-lg text-muted transition group-open/details:rotate-45">+</span>
                </summary>
                <div className="border-t border-line px-5 py-7 sm:px-7 sm:py-9">
                  <div className="mx-auto max-w-2xl whitespace-pre-wrap font-display text-lg leading-[1.9] text-muted sm:text-xl">
                    {chapter.body}
                  </div>
                  {index < officialChapters.length - 1 && (
                    <p className="mt-8 text-center text-[9px] tracking-[0.22em] text-faint">
                      CONTINUE TO THE NEXT MARK ↓
                    </p>
                  )}
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-10" aria-labelledby="archives-heading">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.24em] text-pink">II · BEYOND THE CANON</p>
            <h2 id="archives-heading" className="font-display mt-2 text-3xl font-light sm:text-4xl">
              The Community Archives
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
              Side stories, reflections, and interpretations from readers. These pages
              belong to their authors; they do not change the official chronicle.
            </p>
          </div>
          <Link
            to="/write"
            className="border border-white/30 px-5 py-3 text-[10px] font-bold tracking-[0.16em] text-text transition hover:border-pink hover:text-pink"
          >
            WRITE A SIDE STORY
          </Link>
        </div>

        <p className="mt-6 border-l border-pink/40 pl-4 text-xs leading-6 text-faint">
          Local preview: submissions are saved only in this browser for now. They are
          not published or shared with other visitors.
        </p>

        {communityChapters.length === 0 ? (
          <div className="mt-6 border border-dashed border-line px-6 py-10 text-center">
            <p className="font-display text-2xl text-muted">The archive is quiet.</p>
            <p className="mt-2 text-xs text-faint">Your side story can be the first page here.</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {communityChapters.map((chapter) => (
              <article key={chapter.id} className="border border-line bg-surface p-6">
                <p className="text-[9px] tracking-[0.2em] text-faint">COMMUNITY SUBMISSION</p>
                <h3 className="font-display mt-2 text-2xl font-light">{chapter.title}</h3>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-muted">{chapter.body}</p>
                <p className="mt-5 text-[10px] tracking-wide text-faint">— {chapter.author || 'Anonymous'}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="mt-16 border-t border-line pt-8 text-center">
        <p className="font-display text-2xl italic text-muted">
          “If you hear my name, the story has already ended.”
        </p>
        <p className="mt-3 text-[9px] tracking-[0.24em] text-faint">KAGE NO TSUMI</p>
      </footer>
    </main>
  )
}
