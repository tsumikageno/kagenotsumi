import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputDirectory = path.join(projectRoot, 'dist')
const siteUrl = 'https://kagenotsumi.vercel.app'
const socialImage = `${siteUrl}/banner.jpg`
const socialProfiles = [
  'https://www.instagram.com/kagenotsumi666/',
  'https://www.threads.com/@kagenotsumi666',
  'https://x.com/kagenotsumi',
]

const pages = JSON.parse(
  await readFile(path.join(projectRoot, 'src/seo-pages.json'), 'utf8'),
)
const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8')

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function setMeta(html, attribute, key, value) {
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapeRegExp(key)}["'][^>]*>`, 'i')
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\\n  </head>`)
}

function setCanonical(html, url) {
  const pattern = /<link\\s+[^>]*rel=["']canonical["'][^>]*>/i
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\\n  </head>`)
}

function createStructuredData(pathname, page, canonicalUrl) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Kage no Tsumi',
      url: `${siteUrl}/`,
      sameAs: socialProfiles,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Kage no Tsumi',
      url: `${siteUrl}/`,
      description: 'The official hub for Kage no Tsumi: gaming tools, practical apps, and a story world.',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': page.schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${siteUrl}/#website` },
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  ]

  if (pathname !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: page.title, item: canonicalUrl },
      ],
    })
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
}

for (const [pathname, page] of Object.entries(pages)) {
  const canonicalUrl = pathname === '/' ? `${siteUrl}/` : `${siteUrl}${pathname}`
  let html = template
  html = html.replace(/<title>[^<]*<\\/title>/i, `<title>${escapeHtml(page.title)}</title>`)
  html = setMeta(html, 'name', 'description', page.description)
  html = setMeta(html, 'name', 'robots', page.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
  html = setMeta(html, 'property', 'og:type', 'website')
  html = setMeta(html, 'property', 'og:url', canonicalUrl)
  html = setMeta(html, 'property', 'og:title', page.title)
  html = setMeta(html, 'property', 'og:description', page.description)
  html = setMeta(html, 'property', 'og:site_name', 'Kage no Tsumi')
  html = setMeta(html, 'property', 'og:image', socialImage)
  html = setMeta(html, 'property', 'og:image:alt', 'Kage no Tsumi — NO CAP. JUST CARRY.')
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image')
  html = setMeta(html, 'name', 'twitter:site', '@kagenotsumi')
  html = setMeta(html, 'name', 'twitter:title', page.title)
  html = setMeta(html, 'name', 'twitter:description', page.description)
  html = setMeta(html, 'name', 'twitter:image', socialImage)
  html = setMeta(html, 'name', 'twitter:image:alt', 'Kage no Tsumi — NO CAP. JUST CARRY.')
  html = setCanonical(html, canonicalUrl)
  html = html.replace(
    /<script\\s+type=["']application\\/ld\\+json["'][^>]*>[\\s\\S]*?<\\/script>/i,
    `<script type="application/ld+json">\\n      ${createStructuredData(pathname, page, canonicalUrl)}\\n    </script>`,
  )

  const destination = pathname === '/'
    ? path.join(outputDirectory, 'index.html')
    : path.join(outputDirectory, pathname.slice(1), 'index.html')

  await mkdir(path.dirname(destination), { recursive: true })
  await writeFile(destination, html, 'utf8')
  console.log(`Generated route metadata: ${pathname}`)
}
