import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const siteUrl = 'https://kagenotsumi.vercel.app'
const pages = JSON.parse(await readFile(new URL('../src/seo-pages.json', import.meta.url), 'utf8'))

function readMeta(html, attribute, key) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = html.match(new RegExp('<meta\\s+' + attribute + '="' + escapedKey + '"\\s+content="([^"]*)"[^>]*>', 'i'))
  return match?.[1] ?? null
}

async function readRoute(pathname) {
  const filePath = pathname === '/'
    ? new URL('../dist/index.html', import.meta.url)
    : new URL('../dist' + pathname + '/index.html', import.meta.url)

  return readFile(filePath, 'utf8')
}

test('every configured route has generated crawler-ready HTML', async (t) => {
  for (const [pathname, page] of Object.entries(pages)) {
    await t.test(pathname, async () => {
      const html = await readRoute(pathname)
      const canonicalUrl = pathname === '/' ? siteUrl + '/' : siteUrl + pathname

      assert.match(html, new RegExp('<title>' + page.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</title>'))
      assert.equal(readMeta(html, 'name', 'description'), page.description)
      assert.equal(readMeta(html, 'name', 'robots'), page.noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large')
      assert.equal(readMeta(html, 'property', 'og:title'), page.title)
      assert.equal(readMeta(html, 'property', 'og:description'), page.description)
      assert.equal(readMeta(html, 'property', 'og:url'), canonicalUrl)
      assert.equal(readMeta(html, 'property', 'og:image'), siteUrl + '/banner.jpg')
      assert.match(html, new RegExp('<link rel="canonical" href="' + canonicalUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"'))

      const structuredDataMatch = html.match(/<script type="application\/ld\+json" id="kage-route-structured-data">([\s\S]*?)<\/script>/i)
      assert.ok(structuredDataMatch, 'route JSON-LD script should exist')

      const structuredData = JSON.parse(structuredDataMatch[1])
      const graph = structuredData['@graph']
      assert.ok(graph.some((item) => item['@type'] === 'Organization'))
      assert.ok(graph.some((item) => item['@type'] === 'WebSite'))
      assert.ok(graph.some((item) => item['@type'] === page.schemaType))
      assert.equal(
        graph.some((item) => item['@type'] === 'BreadcrumbList'),
        pathname !== '/',
      )
    })
  }
})
