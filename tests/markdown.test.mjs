import assert from 'node:assert/strict'
import test from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

let vite
let markdown

test.before(async () => {
  globalThis.window = { location: { origin: 'https://kagenotsumi.vercel.app' } }
  vite = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })
  markdown = await vite.ssrLoadModule('/src/components/MarkdownContent.tsx')
})

test.after(async () => {
  await vite?.close()
  delete globalThis.window
})

test('Markdown links tokenize the label and destination separately', () => {
  assert.deepEqual(
    markdown.tokenizeInline('[Example](https://example.com)'), 
    [{ type: 'link', value: 'Example', href: 'https://example.com' }],
  )
})

test('Markdown links render as anchors with safe destinations', () => {
  const markup = renderToStaticMarkup(
    React.createElement(markdown.default, { content: '[Example](https://example.com)' }),
  )

  assert.match(markup, /<a href="https:\/\/example\.com"/)
  assert.match(markup, /<span>Example<\/span><\/a>/)
})

test('unsafe link schemes render as plain text', () => {
  const markup = renderToStaticMarkup(
    React.createElement(markdown.default, { content: '[Unsafe](javascript:alert(1))' }),
  )

  assert.doesNotMatch(markup, /<a/)
  assert.match(markup, />Unsafe</)
})

test('tables render headers and matching row cells', () => {
  const markup = renderToStaticMarkup(
    React.createElement(markdown.default, { content: '| Name | Type |\n| --- | --- |\n| Ash | Note |' }),
  )

  assert.match(markup, /<table/)
  assert.match(markup, /<th[^>]*><span>Name<\/span><\/th>/)
  assert.match(markup, /<td[^>]*><span>Ash<\/span><\/td>/)
})

test('fenced code blocks render safely and accept an unclosed fence', () => {
  const markup = renderToStaticMarkup(
    React.createElement(markdown.default, { content: '```ts\nconst mark = 147\n' }),
  )

  assert.match(markup, /<code>const mark = 147\n<\/code>/)
  assert.match(markup, /Copy ts block/)
})
