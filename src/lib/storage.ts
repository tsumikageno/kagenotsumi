const CHAPTERS_KEY = 'kage-chapters'
const SIN_COUNT_KEY = 'kage-sin-count'

export type Chapter = {
  id: string
  title: string
  body: string
  author?: string
  createdAt: string
  isOfficial?: boolean
}

const OFFICIAL_CHAPTERS: Chapter[] = [
  {
    id: 'official-1',
    title: 'Chapter 1: The First Sin',
    body: 'Age seven · Kage Clan\n\nHe doesn’t celebrate — he visits the place of his first sin alone.\n\nEvery year he adds one more sin.',
    isOfficial: true,
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'official-2',
    title: 'Chapter 2: The Boy Who Left The Shadows',
    body: 'Age sixteen · The departure\n\nAt sixteen, he left. Now he works alone. The number follows him anyway.\n\nThe shadow does not follow me. It waits for me to catch up.',
    isOfficial: true,
    createdAt: '2024-02-01T00:00:00.000Z',
  },
  {
    id: 'official-3',
    title: 'Chapter 3: 147 Marks',
    body: '147 sins. 147 marks.\n\nEvery mark is a choice that cannot be undone.\n\nHis story is not about becoming good. It is about whether a boy made of sins can still find light.',
    isOfficial: true,
    createdAt: '2024-03-01T00:00:00.000Z',
  },
]

export function getChapters(): Chapter[] {
  try {
    const raw = localStorage.getItem(CHAPTERS_KEY)
    const userChapters: Chapter[] = raw ? JSON.parse(raw) : []
    return [...OFFICIAL_CHAPTERS, ...userChapters]
  } catch {
    return OFFICIAL_CHAPTERS
  }
}

export function saveChapter(title: string, body: string, author?: string): Chapter {
  const chapter: Chapter = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    body: body.trim(),
    author: author?.trim() || 'Anonymous',
    createdAt: new Date().toISOString(),
    isOfficial: false,
  }

  const raw = localStorage.getItem(CHAPTERS_KEY)
  const existing: Chapter[] = raw ? JSON.parse(raw) : []
  existing.push(chapter)
  localStorage.setItem(CHAPTERS_KEY, JSON.stringify(existing))
  return chapter
}

export function getSinCount(): number {
  try {
    const val = localStorage.getItem(SIN_COUNT_KEY)
    return val ? parseInt(val, 10) : 147
  } catch {
    return 147
  }
}

export function incrementSinCount(): number {
  const current = getSinCount()
  const next = current + 1
  localStorage.setItem(SIN_COUNT_KEY, String(next))
  return next
}
