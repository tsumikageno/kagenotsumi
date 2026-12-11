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
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-7 sm:py-16">
      <p className="text-[11px] font-semibold tracking-wider text-pink">
        THE COMMUNITY ARCHIVES
      </p>
      <h1 className="font-display glow-heading mt-2 text-4xl font-light sm:text-5xl">
        Leave a page behind
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
        Write a side story, a reflection, or your own interpretation of the world.
        Community pages are separate from the official Kage no Tsumi chronicle.
      </p>
      <p className="mt-5 border-l border-pink/40 pl-4 text-xs leading-6 text-faint">
        This is a local preview: your submission is stored in this browser only.
        It will not appear for other visitors until a shared publishing system is added.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div>
          <label htmlFor="title" className="block text-[11px] tracking-wider text-muted">
            PAGE TITLE
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="A page from the silence…"
            className="mt-2 w-full border border-line bg-surface px-4 py-3 text-text outline-none transition focus:border-pink/50"
          />
        </div>

        <div>
          <label htmlFor="body" className="block text-[11px] tracking-wider text-muted">
            YOUR WRITING
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={10}
            placeholder="Begin wherever your story needs to begin…"
            className="mt-2 w-full resize-y border border-line bg-surface px-4 py-3 text-text outline-none transition focus:border-pink/50"
          />
        </div>

        <div>
          <label htmlFor="author" className="block text-[11px] tracking-wider text-muted">
            YOUR NAME (OPTIONAL)
          </label>
          <input
            id="author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Anonymous"
            className="mt-2 w-full border border-line bg-surface px-4 py-3 text-text outline-none transition focus:border-pink/50"
          />
        </div>

        {message && (
          <p
            className={`text-sm ${status === 'error' ? 'text-red-400' : 'text-pink'}`}
            role="status"
          >
            {message}
          </p>
        )}

        <div className="flex flex-wrap gap-4 pt-2">
          <button
            type="submit"
            disabled={status === 'saving'}
            className="bg-white px-6 py-3 text-xs font-bold tracking-wide text-black transition hover:bg-pink disabled:opacity-50"
          >
            {status === 'saving' ? 'SAVING…' : 'SAVE TO THE ARCHIVES'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/hub')}
            className="border border-white/30 px-6 py-3 text-xs font-bold tracking-wide text-white transition hover:border-white"
          >
            CANCEL
          </button>
        </div>
      </form>
    </main>
  )
}
