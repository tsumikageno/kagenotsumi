const CHAPTERS_KEY = 'kage-chapters'
const SIN_COUNT_KEY = 'kage-sin-count'

export type Chapter = {
  id: string
  title: string
  body: string
  author?: string
  kind?: 'story' | 'note'
  createdAt: string
  isOfficial?: boolean
}

const OFFICIAL_CHAPTERS: Chapter[] = [
  {
    id: 'official-1',
    title: 'The First Sin',
    body: `AGE SEVEN · THE KAGE CLAN

There are places a person leaves behind, and places that refuse to let a person go.

On the day he turns seven, the boy does not ask for a celebration. He returns alone to the place where his first sin began.

He remembers the silence more clearly than anything else. Not because nothing happened, but because the world continued as if it had. Somewhere beyond that place, people spoke, doors opened, and another ordinary day carried on. For him, the day never quite ended.

No one gives the moment a name that makes it easier to carry. He learns that a choice can outlive the instant in which it is made. It can follow a person into rooms that have never heard of it. It can become a weight no one else can see.

He is seven. He does not yet understand the shape of a life. He only understands that something has changed, and that pretending otherwise will not change it back.

So he keeps the memory.

Each year, he returns. Each year, another mark is added—not as a trophy, and never as proof of strength. A mark is a reminder: an action happened, a consequence remained, and forgetting would be its own kind of lie.

The first sin does not make him a monster. It makes him a child who has learned too early that innocence can be lost, and that living afterward is its own difficult choice.`,
    isOfficial: true,
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'official-2',
    title: 'The Boy Who Left the Shadows',
    body: `AGE SIXTEEN · THE DEPARTURE

At sixteen, he leaves.

The decision does not arrive with a grand speech. There is no audience to witness it, no promise that the road ahead will be kinder. There is only the departure, and the quiet understanding that staying would mean remaining inside a life he could no longer carry in the same way.

The Kage Clan becomes the place behind him. He takes no clean ending with him. The past does not stay where it is placed, and distance is not the same thing as freedom.

Alone, he begins to learn the difference between silence and peace. Silence can be chosen. It can protect a thought until the thought is ready to be faced. But silence can also become a hiding place, and a person can disappear inside it without ever moving.

He works alone. He keeps moving. The number follows.

Sometimes he imagines that a shadow is something cast behind a person, proof that light has reached them. But his own shadow seems to wait ahead, patient and unmoved, as if it knows every road he will take.

He cannot outrun what happened. He can only decide what he does next.

The shadow does not follow me. It waits for me to catch up.`,
    isOfficial: true,
    createdAt: '2024-02-01T00:00:00.000Z',
  },
  {
    id: 'official-3',
    title: '147 Marks',
    body: `THE COUNT · THE WEIGHT

147 sins. 147 marks.

A number is easier to carry than a memory. It can be repeated without explaining anything. It can be written down, counted, and mistaken for an answer.

But the marks are not a score. They do not measure power, and they do not make the past impressive. Each one stands for a choice that cannot be undone—a point where one road was taken and another was left behind.

Some consequences are visible. Others live quietly in the space between what a person says and what they cannot bring themselves to say. The count does not tell the whole story. It only refuses to let the story be reduced to nothing.

He does not ask the marks to forgive him. He does not call every wound a lesson. Regret alone cannot repair what has been broken, and punishment is not the same as responsibility.

Still, the count leaves room for a question.

If a person is shaped by the things they have done, are they condemned to repeat them? Or can the next choice mean something, even when it cannot erase the last?

This is not a story about becoming innocent again. It is about what remains possible after innocence is gone.

147 marks. No clean slate. No final answer.

Only the next choice.`,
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

export function saveChapter(title: string, body: string, author?: string, kind: 'story' | 'note' = 'story'): Chapter {
  const chapter: Chapter = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    body: body.trim(),
    author: author?.trim() || 'Anonymous',
    kind,
    createdAt: new Date().toISOString(),
    isOfficial: false,
  }

  const raw = localStorage.getItem(CHAPTERS_KEY)
  const existing: Chapter[] = raw ? JSON.parse(raw) : []
  existing.push(chapter)
  localStorage.setItem(CHAPTERS_KEY, JSON.stringify(existing))
  return chapter
}

export function updateChapter(id: string, title: string, body: string, author?: string, kind: 'story' | 'note' = 'story'): Chapter {
  const raw = localStorage.getItem(CHAPTERS_KEY)
  const existing: Chapter[] = raw ? JSON.parse(raw) : []
  const index = existing.findIndex((chapter) => chapter.id === id)

  if (index === -1) {
    throw new Error('Community page not found.')
  }

  const updated: Chapter = {
    ...existing[index],
    title: title.trim(),
    body: body.trim(),
    author: author?.trim() || 'Anonymous',
    kind,
  }

  existing[index] = updated
  localStorage.setItem(CHAPTERS_KEY, JSON.stringify(existing))
  return updated
}

export function deleteChapter(id: string): void {
  const raw = localStorage.getItem(CHAPTERS_KEY)
  const existing: Chapter[] = raw ? JSON.parse(raw) : []
  const remaining = existing.filter((chapter) => chapter.id !== id)

  if (remaining.length === existing.length) {
    throw new Error('Community page not found.')
  }

  localStorage.setItem(CHAPTERS_KEY, JSON.stringify(remaining))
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
