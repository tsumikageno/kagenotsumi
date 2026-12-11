import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveChapter } from '../lib/storage'

export default function Write() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) {
      setStatus('error')
      setMessage('Give your side story a title and some text.')
      return
    }

    setStatus('saving')
    try {
      saveChapter(title, body, author)
      setStatus('saved')
      setMessage('Side story saved in this browser.')
      setTimeout(() => navigate('/hub'), 900)
    } catch {
      setStatus('error')
      setMessage('The side story could not be saved.')
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-7 sm:pb-20 sm:pt-14">
      <header className="relative mb-10 overflow-hidden border border-line bg-surface px-6 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-pink/5 blur-3xl" />
        <p className="relative text-[10px] font-semibold tracking-[0.28em] text-pink">
          KAGE NO TSUMI · THE COMMUNITY ARCHIVES
        </p>
        <h1 className="font-display glow-heading relative mt-4 max-w-3xl text-5xl font-light leading-[0.95] sm:text-7xl">
          Leave a page behind.
        </h1>
        <p className="relative mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
          Write a side story, a reflection, or your own interpretation of the world.
          Community pages are separate from the official Kage no Tsumi chronicle.
        </p>
      </header>

      <section className="mx-auto max-w-3xl">
        <p className="border-l border-pink/50 pl-4 text-xs leading-6 text-faint">
          Local preview: your submission is stored in this browser only. It will not appear
          for other visitors until a shared publishing system is added.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="title" className="block text-[10px] font-semibold tracking-[0.18em] text-muted">
              PAGE TITLE
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="A page from the silence…"
              className="mt-2 w-full border border-line bg-surface px-4 py-3 text-text outline-none transition placeholder:text-faint focus:border-pink/60"
            />
          </div>

          <div>
            <label htmlFor="body" className="block text-[10px] font-semibold tracking-[0.18em] text-muted">
              YOUR WRITING
            </label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={10}
              placeholder="Begin wherever your story needs to begin…"
              className="mt-2 w-full resize-y border border-line bg-surface px-4 py-3 text-text outline-none transition placeholder:text-faint focus:border-pink/60"
            />
          </div>

          <div>
            <label htmlFor="author" className="block text-[10px] font-semibold tracking-[0.18em] text-muted">
              YOUR NAME (OPTIONAL)
            </label>
            <input
              id="author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Anonymous"
              className="mt-2 w-full border border-line bg-surface px-4 py-3 text-text outline-none transition placeholder:text-faint focus:border-pink/60"
            />
          </div>

          {message && (
            <p className={`text-sm ${status === 'error' ? 'text-red-400' : 'text-pink'}`} role="status">
              {message}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={status === 'saving'}
              className="bg-[#FFEAF2] px-6 py-3 text-[10px] font-bold tracking-[0.18em] text-black transition hover:bg-white disabled:opacity-50"
            >
              {status === 'saving' ? 'SAVING…' : 'SAVE TO THE ARCHIVES'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/hub')}
              className="border border-white/30 px-6 py-3 text-[10px] font-bold tracking-[0.18em] text-white transition hover:border-pink hover:text-pink"
            >
              CANCEL
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}
