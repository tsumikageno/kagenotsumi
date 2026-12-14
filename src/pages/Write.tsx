import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveChapter } from '../lib/storage'
import MarkdownContent from '../components/MarkdownContent'

export default function Write() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [author, setAuthor] = useState('')
  const [kind, setKind] = useState<'story' | 'note'>('story')
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) {
      setStatus('error')
      setMessage('Give your page a title and some writing.')
      return
    }

    setStatus('saving')
    try {
      saveChapter(title, body, author, kind)
      setStatus('saved')
      setMessage(kind === 'note' ? 'Note saved in this browser.' : 'Side story saved in this browser.')
      window.setTimeout(() => navigate('/hub'), 900)
    } catch {
      setStatus('error')
      setMessage('The page could not be saved. Check your browser storage and try again.')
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
          Add a side story, a quick note, a reflection, or an interpretation of the world.
          Every community page stays separate from the official chronicle.
        </p>
      </header>

      <section className="mx-auto max-w-5xl">
        <p className="border-l border-pink/50 pl-4 text-xs leading-6 text-faint">
          Local notebook: pages are stored in this browser only. They are not shared with other visitors.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <fieldset>
            <legend className="mb-3 block text-[10px] font-semibold tracking-[0.18em] text-muted">WHAT ARE YOU ADDING?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={`flex cursor-pointer items-start gap-3 border p-4 transition ${kind === 'story' ? 'border-pink/60 bg-pink/5' : 'border-line bg-surface hover:border-white/30'}`}>
                <input type="radio" name="page-kind" value="story" checked={kind === 'story'} onChange={() => setKind('story')} className="mt-1 accent-pink" />
                <span><span className="block text-sm font-semibold text-text">Side story</span><span className="mt-1 block text-xs leading-5 text-muted">A longer scene, alternate perspective, or piece of fiction.</span></span>
              </label>
              <label className={`flex cursor-pointer items-start gap-3 border p-4 transition ${kind === 'note' ? 'border-pink/60 bg-pink/5' : 'border-line bg-surface hover:border-white/30'}`}>
                <input type="radio" name="page-kind" value="note" checked={kind === 'note'} onChange={() => setKind('note')} className="mt-1 accent-pink" />
                <span><span className="block text-sm font-semibold text-text">Note</span><span className="mt-1 block text-xs leading-5 text-muted">A thought, lore detail, theory, reminder, or short entry.</span></span>
              </label>
            </div>
          </fieldset>

          <div>
            <label htmlFor="title" className="block text-[10px] font-semibold tracking-[0.18em] text-muted">PAGE TITLE</label>
            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={kind === 'note' ? 'A thought worth keeping…' : 'A page from the silence…'} className="mt-2 w-full border border-line bg-surface px-4 py-3 text-text outline-none transition placeholder:text-faint focus:border-pink/60" />
          </div>

          <div>
            <label htmlFor="body" className="block text-[10px] font-semibold tracking-[0.18em] text-muted">YOUR WRITING <span className="ml-2 font-normal tracking-normal text-faint">Markdown supported</span></label>
            <div className="mt-2 grid gap-4 lg:grid-cols-2">
              <div>
                <textarea id="body" value={body} onChange={(e) => setBody(e.target.value)} rows={16} placeholder={'# A heading\n\nWrite your thoughts here. Use **bold**, *italic*, quotes, lists, links, and more…'} className="w-full resize-y border border-line bg-surface px-4 py-3 font-mono text-sm leading-7 text-text outline-none transition placeholder:text-faint focus:border-pink/60" />
                <p className="mt-2 text-[10px] leading-5 text-faint">Markdown: # headings · **bold** · *italic* · &gt; quotes · - lists · [links](https://example.com) · `code`</p>
              </div>
              <div className="min-h-[260px] border border-line bg-surface/70 p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-pink">LIVE PREVIEW</span>
                  <span className="text-[9px] tracking-[0.15em] text-faint">{kind === 'note' ? 'NOTE' : 'SIDE STORY'}</span>
                </div>
                {title.trim() && <h2 className="font-display mb-5 text-3xl font-light text-text">{title}</h2>}
                {body.trim() ? <MarkdownContent content={body} /> : <p className="text-sm italic text-faint">Your formatted writing will appear here…</p>}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="author" className="block text-[10px] font-semibold tracking-[0.18em] text-muted">YOUR NAME (OPTIONAL)</label>
            <input id="author" type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Anonymous" className="mt-2 w-full border border-line bg-surface px-4 py-3 text-text outline-none transition placeholder:text-faint focus:border-pink/60" />
          </div>

          {message && <p className={`text-sm ${status === 'error' ? 'text-red-400' : 'text-pink'}`} role="status">{message}</p>}

          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" disabled={status === 'saving'} className="bg-[#FFEAF2] px-6 py-3 text-[10px] font-bold tracking-[0.18em] text-black transition hover:bg-white disabled:opacity-50">
              {status === 'saving' ? 'SAVING…' : kind === 'note' ? 'SAVE NOTE' : 'SAVE TO THE ARCHIVES'}
            </button>
            <button type="button" onClick={() => navigate('/hub')} className="border border-white/30 px-6 py-3 text-[10px] font-bold tracking-[0.18em] text-white transition hover:border-pink hover:text-pink">CANCEL</button>
          </div>
        </form>
      </section>
    </main>
  )
}
