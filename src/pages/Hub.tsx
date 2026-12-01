import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getChapters, type Chapter } from '../lib/storage'

export default function Hub() {
  const [chapters, setChapters] = useState<Chapter[]>([])

  useEffect(() => {
    setChapters(getChapters())
  }, [])

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-7 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-pink">
            A STORY HUB · SHADOW SIN
          </p>
          <h1 className="font-display glow-heading mt-2 text-4xl font-light sm:text-6xl">
            The Chapters
          </h1>
          <p className="mt-3 max-w-md text-sm text-muted">
            Official stories and chapters written by readers. The next one could be yours.
          </p>
        </div>
        <Link
          to="/write"
          className="bg-white px-5 py-3 text-xs font-bold tracking-wide text-black transition hover:bg-pink"
        >
          ADD CHAPTER TO THE HUB
        </Link>
      </div>

      <div className="mt-12 space-y-4">
        {chapters.length === 0 ? (
          <p className="text-muted">No chapters yet.</p>
        ) : (
          chapters.map((ch) => (
            <article
              key={ch.id}
              className="border border-line bg-surface p-6 transition hover:border-pink/30 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-light sm:text-3xl">
                  {ch.title}
                </h2>
                {ch.isOfficial ? (
                  <span className="text-[10px] tracking-wider text-pink">
                    OFFICIAL
                  </span>
                ) : (
                  <span className="text-[10px] tracking-wider text-muted">
                    YOUR CHAPTER · SAVED
                  </span>
                )}
              </div>
              <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-muted">
                {ch.body}
              </div>
              {!ch.isOfficial && ch.author && (
                <p className="mt-4 text-[11px] tracking-wide text-faint">
                  — {ch.author}
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  )
}
