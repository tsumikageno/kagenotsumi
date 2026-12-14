import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy } from 'lucide-react'
import { deleteChapter, exportCommunityArchive, getChapters, importCommunityArchive, updateChapter, type Chapter } from '../lib/storage'
import MarkdownContent from '../components/MarkdownContent'

export default function Hub() {
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editBody, setEditBody] = useState('')
  const [editAuthor, setEditAuthor] = useState('')
  const [editKind, setEditKind] = useState<'story' | 'note'>('story')
  const [archiveFilter, setArchiveFilter] = useState<'all' | 'story' | 'note'>('all')
  const [archiveMessage, setArchiveMessage] = useState('')
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null)

  useEffect(() => {
    setChapters(getChapters())
  }, [])

  const officialChapters = chapters.filter((chapter) => chapter.isOfficial)
  const communityChapters = chapters.filter((chapter) => !chapter.isOfficial)
  const visibleCommunityChapters = communityChapters.filter((chapter) => archiveFilter === 'all' || (chapter.kind || 'story') === archiveFilter)

  const beginEdit = (chapter: Chapter) => {
    setEditingId(chapter.id)
    setEditTitle(chapter.title)
    setEditBody(chapter.body)
    setEditAuthor(chapter.author || '')
    setEditKind(chapter.kind || 'story')
    setDeleteId(null)
    setArchiveMessage('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
    setEditBody('')
    setEditAuthor('')
  }

  const handleUpdate = (event: React.FormEvent<HTMLFormElement>, id: string) => {
    event.preventDefault()
    if (!editTitle.trim() || !editBody.trim()) {
      setArchiveMessage('A page needs both a title and some writing.')
      return
    }

    try {
      updateChapter(id, editTitle, editBody, editAuthor, editKind)
      setChapters(getChapters())
      cancelEdit()
      setArchiveMessage('Your archive page has been updated.')
    } catch {
      setArchiveMessage('Could not update that page. Please try again.')
    }
  }

  const handleDelete = (id: string) => {
    try {
      deleteChapter(id)
      setChapters(getChapters())
      setDeleteId(null)
      setArchiveMessage('The page has been removed from this browser.')
    } catch {
      setArchiveMessage('Could not delete that page. Please try again.')
    }
  }

  const handleCopyNote = async (chapter: Chapter) => {
    try {
      await navigator.clipboard.writeText(`# ${chapter.title}\n\n${chapter.body}`)
      setCopiedNoteId(chapter.id)
      setArchiveMessage('Note copied as Markdown.')
      window.setTimeout(() => {
        setCopiedNoteId((current) => current === chapter.id ? null : current)
      }, 1600)
    } catch {
      setArchiveMessage('Could not copy this note. Check clipboard permissions and try again.')
    }
  }

  const handleExportArchive = () => {
    try {
      const blob = new Blob([exportCommunityArchive()], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `kage-community-archive-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 0)
      setArchiveMessage('Community archive backup downloaded.')
    } catch (error) {
      setArchiveMessage(error instanceof Error ? `Could not export the archive: ${error.message}` : 'Could not export the archive.')
    }
  }

  const handleImportArchive = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return

    try {
      const importedCount = importCommunityArchive(await file.text())
      setChapters(getChapters())
      setArchiveMessage(importedCount === 1
        ? 'Imported 1 community page. Existing pages were kept.'
        : `Imported ${importedCount} community pages. Existing pages were kept; duplicate IDs were skipped.`)
    } catch (error) {
      setArchiveMessage(error instanceof Error ? `Could not import the archive: ${error.message}` : 'Could not import the archive.')
    } finally {
      input.value = ''
    }
  }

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
          <a href="#chapter-1" className="bg-white px-5 py-3 text-[10px] font-bold tracking-[0.18em] text-black transition hover:bg-pink">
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
            <h2 id="chronicle-heading" className="font-display mt-2 text-3xl font-light sm:text-4xl">The Chronicle</h2>
          </div>
          <p className="max-w-xs text-xs leading-6 text-muted">Read in order. Each chapter adds another piece, never the whole answer.</p>
        </div>

        <div className="space-y-3">
          {officialChapters.map((chapter, index) => (
            <article id={`chapter-${index + 1}`} key={chapter.id} className="group border border-line bg-surface transition hover:border-pink/30">
              <details className="group/details">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 px-5 py-6 sm:px-7 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-3xl font-light text-pink/70">{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] tracking-[0.2em] text-faint">
                      {index === 0 ? 'AGE SEVEN · THE KAGE CLAN' : index === 1 ? 'AGE SIXTEEN · THE DEPARTURE' : 'THE COUNT · THE WEIGHT'}
                    </span>
                    <span className="mt-1 block font-display text-2xl font-light text-text sm:text-3xl">{chapter.title}</span>
                  </span>
                  <span className="text-[9px] tracking-[0.18em] text-pink">OFFICIAL</span>
                  <span className="text-lg text-muted transition group-open/details:rotate-45">+</span>
                </summary>
                <div className="border-t border-line px-5 py-7 sm:px-7 sm:py-9">
                  <div className="mx-auto max-w-2xl whitespace-pre-wrap font-display text-lg leading-[1.9] text-muted sm:text-xl">{chapter.body}</div>
                  {index < officialChapters.length - 1 && <p className="mt-8 text-center text-[9px] tracking-[0.22em] text-faint">CONTINUE TO THE NEXT MARK ↓</p>}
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
            <h2 id="archives-heading" className="font-display mt-2 text-3xl font-light sm:text-4xl">The Community Archives</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
              Side stories, reflections, and interpretations from readers. These pages belong to their authors; they do not change the official chronicle.
            </p>
          </div>
          <Link to="/write" className="border border-white/30 px-5 py-3 text-[10px] font-bold tracking-[0.16em] text-text transition hover:border-pink hover:text-pink">
            WRITE A SIDE STORY
          </Link>
        </div>

        <p className="mt-6 border-l border-pink/40 pl-4 text-xs leading-6 text-faint">
          Local notebook: pages are saved only in this browser and are not shared with other visitors. Browser storage is limited; a full quota can prevent saves or imports, so export a backup regularly.
        </p>
        {archiveMessage && <p className="mt-4 text-xs text-pink" role="status">{archiveMessage}</p>}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" onClick={handleExportArchive} className="border border-white/30 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-text transition hover:border-pink hover:text-pink">
            EXPORT BACKUP
          </button>
          <label className="cursor-pointer border border-white/30 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-text transition hover:border-pink hover:text-pink focus-within:outline focus-within:outline-2 focus-within:outline-pink">
            IMPORT BACKUP
            <input type="file" accept=".json,application/json" aria-label="Import community archive backup" onChange={(event) => void handleImportArchive(event)} className="sr-only" />
          </label>
          <span className="text-[10px] text-faint">Import merges pages; matching IDs are skipped.</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter community archive pages">
          {(['all', 'story', 'note'] as const).map((filter) => (
            <button key={filter} type="button" onClick={() => setArchiveFilter(filter)} aria-pressed={archiveFilter === filter} className={`border px-4 py-2 text-[9px] font-bold tracking-[0.16em] transition ${archiveFilter === filter ? 'border-pink bg-pink/10 text-pink' : 'border-line text-muted hover:border-white/30 hover:text-text'}`}>
              {filter === 'all' ? 'ALL PAGES' : filter === 'story' ? 'SIDE STORIES' : 'NOTES'} {filter === 'all' ? `(${communityChapters.length})` : `(${communityChapters.filter((chapter) => (chapter.kind || 'story') === filter).length})`}
            </button>
          ))}
        </div>
        {communityChapters.length === 0 ? (
          <div className="mt-6 border border-dashed border-line px-6 py-10 text-center">
            <p className="font-display text-2xl text-muted">The archive is quiet.</p>
            <p className="mt-2 text-xs text-faint">Your side story can be the first page here.</p>
          </div>
        ) : visibleCommunityChapters.length === 0 ? (
          <div className="mt-6 border border-dashed border-line px-6 py-8 text-center"><p className="text-sm text-muted">No {archiveFilter === 'note' ? 'notes' : 'side stories'} here yet.</p></div>
        ) : (
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {visibleCommunityChapters.map((chapter) => (
              <article key={chapter.id} className="border border-line bg-surface p-6">
                {editingId === chapter.id ? (
                  <form onSubmit={(event) => handleUpdate(event, chapter.id)} className="space-y-4">
                    <p className="text-[9px] tracking-[0.2em] text-pink">EDIT ARCHIVE PAGE</p>
                    <label className="block text-[10px] tracking-wider text-muted" htmlFor={`edit-kind-${chapter.id}`}>PAGE TYPE</label>
                    <select id={`edit-kind-${chapter.id}`} value={editKind} onChange={(event) => setEditKind(event.target.value as 'story' | 'note')} className="w-full border border-line bg-black px-3 py-2 text-sm text-text outline-none focus:border-pink/50"><option value="story">Side story</option><option value="note">Note</option></select>
                    <label className="block text-[10px] tracking-wider text-muted" htmlFor={`edit-title-${chapter.id}`}>PAGE TITLE</label>
                    <input id={`edit-title-${chapter.id}`} value={editTitle} onChange={(event) => setEditTitle(event.target.value)} className="w-full border border-line bg-black px-3 py-2 text-sm text-text outline-none focus:border-pink/50" />
                    <label className="block text-[10px] tracking-wider text-muted" htmlFor={`edit-body-${chapter.id}`}>YOUR WRITING</label>
                    <textarea id={`edit-body-${chapter.id}`} value={editBody} onChange={(event) => setEditBody(event.target.value)} rows={8} className="w-full resize-y border border-line bg-black px-3 py-2 font-mono text-sm leading-6 text-text outline-none focus:border-pink/50" />
                    <div className="border border-line bg-black/50 p-4"><p className="mb-3 text-[9px] tracking-[0.18em] text-pink">MARKDOWN PREVIEW</p><MarkdownContent content={editBody} /></div>
                    <label className="block text-[10px] tracking-wider text-muted" htmlFor={`edit-author-${chapter.id}`}>AUTHOR</label>
                    <input id={`edit-author-${chapter.id}`} value={editAuthor} onChange={(event) => setEditAuthor(event.target.value)} className="w-full border border-line bg-black px-3 py-2 text-sm text-text outline-none focus:border-pink/50" />
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button type="submit" className="bg-white px-4 py-2 text-[10px] font-bold tracking-wider text-black hover:bg-pink">SAVE CHANGES</button>
                      <button type="button" onClick={cancelEdit} className="border border-white/30 px-4 py-2 text-[10px] font-bold tracking-wider text-text hover:border-white">CANCEL</button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[9px] tracking-[0.2em] text-faint">COMMUNITY {chapter.kind === 'note' ? 'NOTE' : 'STORY'}</p>
                      <div className="flex items-center gap-2">
                        <span className="border border-line px-2 py-1 text-[8px] tracking-[0.16em] text-pink">{chapter.kind === 'note' ? 'NOTE' : 'SIDE STORY'}</span>
                        {chapter.kind === 'note' && (
                          <button
                            type="button"
                            onClick={() => void handleCopyNote(chapter)}
                            aria-label={`Copy note: ${chapter.title}`}
                            title={copiedNoteId === chapter.id ? 'Copied!' : 'Copy note as Markdown'}
                            className="rounded border border-line p-1.5 text-muted transition hover:border-pink/50 hover:text-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink"
                          >
                            {copiedNoteId === chapter.id ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                          </button>
                        )}
                      </div>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-light">{chapter.title}</h3>
                    <div className="mt-4"><MarkdownContent content={chapter.body} className="text-sm leading-7" /></div>
                    <p className="mt-5 text-[10px] tracking-wide text-faint">— {chapter.author || 'Anonymous'}</p>
                    {deleteId === chapter.id ? (
                      <div className="mt-5 border-t border-line pt-4">
                        <p className="text-xs text-muted">Delete this page from this browser? This cannot be undone.</p>
                        <div className="mt-3 flex gap-3">
                          <button type="button" onClick={() => handleDelete(chapter.id)} className="bg-red-500/15 px-4 py-2 text-[10px] font-bold tracking-wider text-red-300 hover:bg-red-500/25">YES, DELETE</button>
                          <button type="button" onClick={() => setDeleteId(null)} className="border border-white/30 px-4 py-2 text-[10px] font-bold tracking-wider text-text hover:border-white">KEEP PAGE</button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4">
                        <button type="button" onClick={() => beginEdit(chapter)} className="border border-white/30 px-4 py-2 text-[10px] font-bold tracking-wider text-text transition hover:border-pink hover:text-pink">EDIT PAGE</button>
                        <button type="button" onClick={() => { setDeleteId(chapter.id); setEditingId(null); setArchiveMessage('') }} className="border border-red-400/30 px-4 py-2 text-[10px] font-bold tracking-wider text-red-300 transition hover:border-red-300">DELETE</button>
                      </div>
                    )}
                  </>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="mt-16 border-t border-line pt-8 text-center">
        <p className="font-display text-2xl italic text-muted">“If you hear my name, the story has already ended.”</p>
        <p className="mt-3 text-[9px] tracking-[0.24em] text-faint">KAGE NO TSUMI</p>
      </footer>
    </main>
  )
}
