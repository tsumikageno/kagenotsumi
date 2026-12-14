import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer } from 'vite'

let vite
let storage
const values = new Map()

test.before(async () => {
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
    clear: () => values.clear(),
  }
  vite = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })
  storage = await vite.ssrLoadModule('/src/lib/storage.ts')
})

test.after(async () => {
  await vite?.close()
  delete globalThis.localStorage
})

test.beforeEach(() => {
  values.clear()
})

test('community archive backups round-trip without exporting official chapters', () => {
  storage.saveChapter('A note', 'Remember this.', 'Reader', 'note')
  const backup = JSON.parse(storage.exportCommunityArchive())

  assert.equal(backup.format, 'kage-no-tsumi-community-archive')
  assert.equal(backup.version, 1)
  assert.equal(backup.chapters.length, 1)
  assert.equal(backup.chapters[0].isOfficial, undefined)

  values.clear()
  assert.equal(storage.importCommunityArchive(JSON.stringify(backup)), 1)
  assert.equal(storage.getChapters().filter((chapter) => !chapter.isOfficial).length, 1)
  assert.equal(storage.getChapters().find((chapter) => !chapter.isOfficial).kind, 'note')
})

test('archive import merges, skips existing and official IDs, and marks imported pages as community', () => {
  const existing = storage.saveChapter('Keep this', 'Existing page.')
  const backup = {
    format: 'kage-no-tsumi-community-archive',
    version: 1,
    chapters: [
      { id: existing.id, title: 'Overwrite attempt', body: 'No.', createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'official-1', title: 'Official overwrite', body: 'No.', createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'backup-1', title: 'Imported page', body: 'From backup.', createdAt: '2026-01-01T00:00:00.000Z', isOfficial: true },
    ],
  }

  assert.equal(storage.importCommunityArchive(JSON.stringify(backup)), 1)
  const chapters = storage.getChapters()
  assert.equal(chapters.find((chapter) => chapter.id === existing.id).title, 'Keep this')
  assert.equal(chapters.filter((chapter) => chapter.id === 'official-1').length, 1)
  assert.equal(chapters.find((chapter) => chapter.id === 'backup-1').isOfficial, false)
})

test('invalid backups fail without changing the saved archive', () => {
  const existing = storage.saveChapter('Keep this', 'Existing page.')

  assert.throws(() => storage.importCommunityArchive('{'), /not valid JSON/)
  assert.throws(() => storage.importCommunityArchive(JSON.stringify({
    format: 'kage-no-tsumi-community-archive',
    version: 1,
    chapters: [{ id: 'broken' }],
  })), /invalid community page/)
  assert.deepEqual(storage.getChapters().filter((chapter) => !chapter.isOfficial), [existing])
})
