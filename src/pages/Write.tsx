import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveChapter, incrementSinCount } from '../lib/storage'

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
      setMessage('Give the chapter a title and some story text.')
      return
    }

    setStatus('saving')
    try {
      saveChapter(title, body, author)
      // Optionally increment the sin count when a new chapter is added
      incrementSinCount()
      setStatus('saved')
      setMessage('Chapter saved.')
      setTimeout(() => navigate('/hub'), 900)
    } catch {
      setStatus('error')
      setMessage('The chapter could not be saved.')
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-7 sm:py-16">
      <p className="text-[11px] font-semibold tracking-wider text-pink">
        WRITE NEW CHAPTER
      </p>
      <h1 className="font-display glow-heading mt-2 text-4xl font-light sm:text-5xl">
        Continue the story
      </h1>
      <p className="mt-3 text-sm text-muted">
        Write what happens next… Your chapter will appear in the Story Hub.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div>
          <label htmlFor="title" className="block text-[11px] tracking-wider text-muted">
            CHAPTER TITLE
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Chapter 4: …"
            className="mt-2 w-full border border-line bg-surface px-4 py-3 text-text outline-none transition focus:border-pink/50"
          />
        </div>

        <div>
          <label htmlFor="body" className="block text-[11px] tracking-wider text-muted">
            STORY TEXT
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={10}
            placeholder="Write what happens next…"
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
            className={`text-sm ${
              status === 'error' ? 'text-red-400' : 'text-pink'
            }`}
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
            {status === 'saving' ? 'SAVING…' : 'ADD CHAPTER TO THE HUB'}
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
    </div>
  )
}
