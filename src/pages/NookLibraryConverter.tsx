import { useMemo, useState } from 'react'
import { Check, Clipboard, Download, FileJson, FileText, ListMusic, RotateCcw, Sparkles, Upload } from 'lucide-react'

type Track = {
  id: string
  title: string
  artist: string
  album: string
  path: string
  url: string
  source: 'url'
  format: string
}
type Video = {
  id: string
  title: string
  kind: 'video'
  url: string
  source: 'url'
  format: string
  isLiveStream: boolean
  videoCategory: 'tv' | 'movie'
  group?: string
  logo?: string
}
type Backup = {
  app: 'KageDeck'
  type: 'library-backup'
  version: 2
  exportedAt: string
  favoriteIds: string[]
  favoriteTracks: Track[]
  pinnedVideos: Video[]
  localPlaceholders: unknown[]
}
type Entry = { title: string; url: string; kind: 'audio' | 'video'; group?: string; logo?: string; format: string }

const AUDIO_EXT = /\.(mp3|m4a|aac|flac|ogg|opus|wav|wma)(?:$|[?#])/i
const VIDEO_EXT = /\.(mp4|m4v|webm|mov|mkv)(?:$|[?#])/i
const HLS_EXT = /\.m3u8(?:$|[?#])/i
const isUrl = (value: string) => /^https?:\/\//i.test(value)
const clean = (value: string) => value.trim().replace(/^["']|["']$/g, '')
const slug = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 56) || 'item'

function parseM3u(text: string): Entry[] {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  const entries: Entry[] = []
  const isHlsMaster = lines.some((line) => line.startsWith('#EXT-X-STREAM-INF:'))
  const isHlsMediaPlaylist = !isHlsMaster && lines.some((line) => line.startsWith('#EXT-X-TARGETDURATION:'))
  if (isHlsMediaPlaylist) return []
  let pending: { title?: string; group?: string; logo?: string; kind?: 'audio' | 'video'; format?: string } = {}
  for (const line of lines) {
    if (line.startsWith('#EXT-X-STREAM-INF:')) {
      const resolution = line.match(/RESOLUTION=([^,]+)/i)?.[1]
      pending = { title: resolution ? 'HLS Stream ' + resolution : 'HLS Stream', kind: 'video', format: 'HLS LIVE' }
      continue
    }
    if (line.startsWith('#EXTINF:')) {
      const comma = line.indexOf(',')
      const attrs = line.slice(0, comma < 0 ? undefined : comma)
      const title = comma >= 0 ? line.slice(comma + 1).trim() : ''
      const get = (key: string) => attrs.match(new RegExp('(?:^|\\s)' + key + '="([^"]*)"', 'i'))?.[1]
      const group = get('group-title')
      const logo = get('tvg-logo')
      const metaKind = get('media-type')?.toLowerCase()
      pending = {
        title: get('tvg-name') || title || undefined,
        group,
        logo,
        kind: metaKind === 'audio' ? 'audio' : metaKind === 'video' ? 'video' : undefined,
      }
      continue
    }
    if (line.startsWith('#') || !isUrl(clean(line))) continue
    const url = clean(line)
    const kind = pending.kind || (AUDIO_EXT.test(url) ? 'audio' : 'video')
    entries.push({
      title: pending.title || titleFromUrl(url),
      url,
      kind,
      group: pending.group,
      logo: pending.logo,
      format: HLS_EXT.test(url) ? 'HLS LIVE' : AUDIO_EXT.test(url) ? url.match(/\.([a-z0-9]+)(?:$|[?#])/i)?.[1].toUpperCase() || 'AUDIO' : VIDEO_EXT.test(url) ? url.match(/\.([a-z0-9]+)(?:$|[?#])/i)?.[1].toUpperCase() || 'VIDEO' : 'STREAM',
    })
    pending = {}
  }
  return entries
}

function titleFromUrl(url: string) {
  try {
    const name = decodeURIComponent(new URL(url).pathname.split('/').filter(Boolean).pop() || 'Untitled')
    return name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
  } catch {
    return 'Untitled'
  }
}

function parseText(text: string): Entry[] {
  const entries: Entry[] = []
  const lines = text.split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim().replace(/^[-*+]\s+/, '')
    if (!line || line.startsWith('#')) {
      const markdownLink = line.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/i)
      if (!markdownLink) continue
      const url = clean(markdownLink[2])
      entries.push(makeEntry(markdownLink[1], url))
      continue
    }
    const markdownLink = line.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/i)
    if (markdownLink) {
      entries.push(makeEntry(markdownLink[1], clean(markdownLink[2])))
      continue
    }
    const pair = line.match(/^(.+?)\s*(?:\||\t|\s+—\s+|\s+::\s+)\s*(https?:\/\/\S+)$/i)
    if (pair) {
      entries.push(makeEntry(clean(pair[1]), clean(pair[2])))
      continue
    }
    const url = line.match(/https?:\/\/[^\s<>")]+/i)?.[0]
    if (url) entries.push(makeEntry(titleFromUrl(url), clean(url).replace(/[),.;]+$/, '')))
  }
  return entries
}

function makeEntry(title: string, url: string): Entry {
  const kind = AUDIO_EXT.test(url) ? 'audio' : 'video'
  return {
    title: title.trim() || titleFromUrl(url),
    url,
    kind,
    format: HLS_EXT.test(url) ? 'HLS LIVE' : AUDIO_EXT.test(url) ? url.match(/\.([a-z0-9]+)(?:$|[?#])/i)?.[1].toUpperCase() || 'AUDIO' : VIDEO_EXT.test(url) ? url.match(/\.([a-z0-9]+)(?:$|[?#])/i)?.[1].toUpperCase() || 'VIDEO' : 'STREAM',
  }
}

function makeBackup(entries: Entry[]): Backup {
  const favoriteTracks: Track[] = entries.filter((entry) => entry.kind === 'audio').map((entry, index) => ({
    id: 'url-audio:' + slug(entry.title) + '-' + index,
    title: entry.title,
    artist: 'Unknown Artist',
    album: entry.group || 'Imported',
    path: '',
    url: entry.url,
    source: 'url',
    format: entry.format,
  }))
  const pinnedVideos: Video[] = entries.filter((entry) => entry.kind === 'video').map((entry, index) => ({
    id: 'url:' + slug(entry.title) + '-' + index,
    title: entry.title,
    kind: 'video',
    url: entry.url,
    source: 'url',
    format: entry.format,
    isLiveStream: HLS_EXT.test(entry.url),
    videoCategory: HLS_EXT.test(entry.url) ? 'tv' : 'movie',
    ...(entry.group ? { group: entry.group } : {}),
    ...(entry.logo ? { logo: entry.logo } : {}),
  }))
  return {
    app: 'KageDeck',
    type: 'library-backup',
    version: 2,
    exportedAt: new Date().toISOString(),
    favoriteIds: [],
    favoriteTracks,
    pinnedVideos,
    localPlaceholders: [],
  }
}

function makeM3u(entries: Entry[]): string {
  const quote = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/\r?\n/g, ' ').trim()
  const lines = ['#EXTM3U']
  for (const entry of entries) {
    const attributes = [
      `tvg-name="${quote(entry.title)}"`,
      entry.group ? `group-title="${quote(entry.group)}"` : '',
      entry.logo ? `tvg-logo="${quote(entry.logo)}"` : '',
      `media-type="${entry.kind}"`,
    ].filter(Boolean).join(' ')
    lines.push(`#EXTINF:-1 ${attributes},${quote(entry.title)}`, entry.url)
  }
  return lines.join('\n')
}

function isBackup(value: unknown): value is Backup {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return item.type === 'library-backup' && Array.isArray(item.favoriteTracks) && Array.isArray(item.pinnedVideos)
}

const sample = '#EXTM3U\n#EXTINF:-1 tvg-name="NOOK Radio" group-title="Radio",NOOK Radio\nhttps://example.com/live.mp3\n#EXTINF:-1 tvg-name="Sample TV" group-title="Entertainment",Sample TV\nhttps://example.com/live.m3u8'

export default function NookLibraryConverter() {
  const [input, setInput] = useState(sample)
  const [mode, setMode] = useState<'auto' | 'm3u' | 'text' | 'json'>('auto')
  const [fileName, setFileName] = useState('')
  const [copied, setCopied] = useState(false)
  const [copiedM3u, setCopiedM3u] = useState(false)
  const [error, setError] = useState('')

  const result = useMemo(() => {
    if (!input.trim()) return { entries: [] as Entry[], backup: makeBackup([]), error: '' }
    try {
      const detected = mode === 'auto' ? (input.trimStart().startsWith('{') ? 'json' : input.includes('#EXTM3U') || input.includes('#EXTINF:') ? 'm3u' : 'text') : mode
      if (detected === 'json') {
        const parsed: unknown = JSON.parse(input)
        if (isBackup(parsed)) {
          const backup = { ...parsed, app: 'KageDeck' as const, version: 2 as const }
          const entries: Entry[] = [
            ...backup.favoriteTracks.map((track) => ({ title: track.title, url: track.url, kind: 'audio' as const, group: track.album, format: track.format || 'AUDIO' })),
            ...backup.pinnedVideos.map((video) => ({ title: video.title, url: video.url, kind: 'video' as const, group: video.group, logo: video.logo, format: video.format || 'VIDEO' })),
          ]
          return { entries, backup, error: '' }
        }
        return { entries: [] as Entry[], backup: makeBackup([]), error: 'This JSON is valid, but it is not a supported NOOK library-backup v2 file.' }
      }
      const entries = detected === 'm3u' ? parseM3u(input) : parseText(input)
      const isSegmentPlaylist = detected === 'm3u' && input.includes('#EXT-X-TARGETDURATION:') && !input.includes('#EXT-X-STREAM-INF:')
      const unique = entries.filter((entry, index, all) => isUrl(entry.url) && all.findIndex((other) => other.url === entry.url) === index)
      return { entries: unique, backup: makeBackup(unique), error: unique.length ? '' : isSegmentPlaylist ? 'This is an HLS media-segment playlist. Paste the master playlist (with #EXT-X-STREAM-INF) or the direct .m3u8 URL instead; individual media segments are not library items.' : 'No media links found. Paste URLs, title | URL pairs, Markdown links, or an M3U playlist.' }
    } catch {
      return { entries: [] as Entry[], backup: makeBackup([]), error: 'Could not parse this input. Check the formatting and try again.' }
    }
  }, [input, mode])

  const json = JSON.stringify(result.backup, null, 2)
  const m3u = makeM3u(result.entries)
  const audioCount = result.backup.favoriteTracks.length
  const videoCount = result.backup.pinnedVideos.length
  const canExport = !result.error && (result.entries.length > 0 || input.trim().startsWith('{'))

  const download = () => {
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'nook-library-backup.json'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const downloadM3u = () => {
    const blob = new Blob([m3u], { type: 'audio/x-mpegurl;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'nook-library.m3u'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const copyM3u = async () => {
    try {
      await navigator.clipboard.writeText(m3u)
      setCopiedM3u(true)
      window.setTimeout(() => setCopiedM3u(false), 1800)
    } catch {
      setError('Clipboard access was blocked. Use Download M3U instead.')
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setError('Clipboard access was blocked. Use Download JSON instead.')
    }
  }

  const handleFile = async (file?: File) => {
    if (!file) return
    setFileName(file.name)
    setMode(/\.json$/i.test(file.name) ? 'json' : /\.m3u8?$/i.test(file.name) ? 'm3u' : 'auto')
    setInput(await file.text())
    setError('')
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-7 sm:pt-14">
      <header className="relative mb-8 overflow-hidden border border-line bg-surface px-6 py-9 sm:px-10 sm:py-12">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-pink/5 blur-3xl" />
        <p className="relative text-[10px] font-semibold tracking-[0.28em] text-pink">KAGE NO TSUMI · NOOK UTILITIES</p>
        <h1 className="font-display glow-heading relative mt-4 max-w-3xl text-5xl font-light leading-[0.95] sm:text-7xl">
          Library <span className="italic text-pink">Converter.</span>
        </h1>
        <p className="relative mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Turn plain text, Markdown links, M3U playlists and existing backups into a NOOK-ready library JSON. Convert locally in your browser — your pasted content is never uploaded.
        </p>
        <div className="relative mt-6 flex flex-wrap gap-2 text-[9px] font-bold tracking-[0.16em] text-muted">
          {['TEXT + MARKDOWN', 'M3U / M3U8', 'BACKUP V2', 'LOCAL PROCESSING'].map((tag) => <span key={tag} className="border border-line px-3 py-2">{tag}</span>)}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-3xl">01 — Source</h2>
            <label className="inline-flex cursor-pointer items-center gap-2 border border-line bg-surface px-3 py-2 text-[10px] font-bold tracking-wider transition hover:border-pink">
              <Upload size={14} /> LOAD FILE
              <input type="file" accept=".txt,.md,.m3u,.m3u8,.json,text/plain,text/markdown,application/json,audio/x-mpegurl,application/vnd.apple.mpegurl" className="sr-only" onChange={(event) => handleFile(event.target.files?.[0])} />
            </label>
          </div>
          {fileName && <p className="mb-2 text-[11px] text-pink">Loaded: {fileName}</p>}
          <label htmlFor="source-format" className="mb-2 block text-[9px] font-bold tracking-[0.18em] text-muted">INPUT FORMAT</label>
          <select id="source-format" value={mode} onChange={(event) => setMode(event.target.value as typeof mode)} className="mb-3 w-full border border-line bg-black px-3 py-3 text-sm text-text outline-none focus:border-pink">
            <option value="auto">Auto detect</option>
            <option value="text">Plain text / Markdown</option>
            <option value="m3u">M3U / M3U8 playlist text</option>
            <option value="json">NOOK library JSON v2</option>
          </select>
          <label htmlFor="source-input" className="sr-only">Paste text, Markdown, playlist or JSON</label>
          <textarea id="source-input" value={input} onChange={(event) => { setInput(event.target.value); setFileName(''); setError('') }} spellCheck={false} rows={20} placeholder={'Paste media links, Markdown, M3U playlist content, or a NOOK backup JSON…'} className="w-full resize-y border border-line bg-[#080808] p-4 font-mono text-xs leading-6 text-text outline-none transition placeholder:text-faint focus:border-pink/60" />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[10px] leading-5 text-faint">Accepts one URL per line, Title | URL, Markdown links, #EXTINF playlists, and backup JSON.</p>
            <button type="button" onClick={() => { setInput(''); setFileName(''); setError('') }} className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-muted hover:text-white"><RotateCcw size={12} /> CLEAR</button>
          </div>
        </section>

        <section className="min-w-0">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-display text-3xl">02 — Preview</h2>
            <span className="text-[9px] font-bold tracking-[0.16em] text-pink">LIVE PARSE</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="border border-line bg-surface p-3"><p className="text-[9px] tracking-widest text-muted">TOTAL</p><p className="mt-1 font-display text-3xl">{result.entries.length}</p></div>
            <div className="border border-line bg-surface p-3"><p className="text-[9px] tracking-widest text-muted">AUDIO</p><p className="mt-1 font-display text-3xl">{audioCount}</p></div>
            <div className="border border-line bg-surface p-3"><p className="text-[9px] tracking-widest text-muted">VIDEO</p><p className="mt-1 font-display text-3xl">{videoCount}</p></div>
          </div>
          <div className="mt-3 max-h-[430px] min-h-[240px] overflow-y-auto border border-line bg-surface">
            {result.entries.length ? result.entries.map((entry, index) => (
              <div key={entry.url} className="flex min-w-0 items-start gap-3 border-b border-line px-3 py-3 last:border-0">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-line text-pink">{entry.kind === 'audio' ? <ListMusic size={15} /> : <FileText size={15} />}</span>
                <div className="min-w-0 flex-1">
                  <p className="break-words text-xs font-semibold">{entry.title}</p>
                  <p className="mt-1 break-all text-[10px] leading-5 text-faint">{entry.url}</p>
                  <p className="mt-1 text-[9px] tracking-wider text-pink">{entry.kind.toUpperCase()} · {entry.format}{entry.group ? ' · ' + entry.group : ''}</p>
                </div>
                <span className="text-[9px] text-faint">{String(index + 1).padStart(2, '0')}</span>
              </div>
            )) : <div className="flex min-h-[240px] flex-col items-center justify-center px-6 text-center"><Sparkles size={22} className="text-pink/60" /><p className="mt-3 text-sm text-muted">Your parsed library will appear here.</p><p className="mt-1 text-[10px] text-faint">Paste a playlist or a few media URLs to begin.</p></div>}
          </div>
          {(error || result.error) && <p role="status" className="mt-3 border-l border-amber-400/70 pl-3 text-xs leading-5 text-amber-200">{error || result.error}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={downloadM3u} disabled={!result.entries.length} className="inline-flex items-center gap-2 border border-line px-4 py-3 text-[10px] font-bold tracking-[0.16em] transition hover:border-pink disabled:cursor-not-allowed disabled:opacity-40"><Download size={14} /> DOWNLOAD M3U</button>
            <button type="button" onClick={copyM3u} disabled={!result.entries.length} className="inline-flex items-center gap-2 border border-line px-4 py-3 text-[10px] font-bold tracking-[0.16em] transition hover:border-pink disabled:cursor-not-allowed disabled:opacity-40">{copiedM3u ? <Check size={14} /> : <Clipboard size={14} />}{copiedM3u ? 'M3U COPIED' : 'COPY AS M3U'}</button>
            <button type="button" onClick={download} disabled={!canExport} className="inline-flex items-center gap-2 bg-pink px-5 py-3 text-[10px] font-extrabold tracking-[0.16em] text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"><Download size={14} /> DOWNLOAD NOOK JSON</button>
            <button type="button" onClick={copy} disabled={!result.entries.length && !input.trim().startsWith('{')} className="inline-flex items-center gap-2 border border-line px-4 py-3 text-[10px] font-bold tracking-[0.16em] transition hover:border-pink disabled:cursor-not-allowed disabled:opacity-40">{copied ? <Check size={14} /> : <Clipboard size={14} />}{copied ? 'COPIED' : 'COPY JSON'}</button>
          </div>
        </section>
      </div>

      <section className="mt-8 border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center gap-2"><FileJson size={17} className="text-pink" /><h2 className="text-[10px] font-bold tracking-[0.2em]">OUTPUT FORMAT · LIBRARY BACKUP V2</h2></div>
        <pre className="mt-4 overflow-x-auto border border-line bg-black p-4 text-[10px] leading-5 text-muted"><code>{JSON.stringify({ app: 'KageDeck', type: 'library-backup', version: 2, exportedAt: 'ISO timestamp', favoriteIds: [], favoriteTracks: [], pinnedVideos: [], localPlaceholders: [] }, null, 2)}</code></pre>
        <p className="mt-3 text-[11px] leading-6 text-faint">The converter classifies common audio file links as favorite tracks and video/HLS links as pinned videos. HLS playlist URLs are stored as live TV entries. A remote .m3u8 manifest URL is kept as a stream URL; the converter does not fetch remote manifests, avoiding CORS and privacy issues.</p>
      </section>
    </main>
  )
}
