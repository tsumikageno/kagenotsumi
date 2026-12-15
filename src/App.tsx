import { useEffect } from 'react'
import ErrorBoundary from './components/ErrorBoundary'
import { Routes, Route, useLocation } from 'react-router-dom'
import pageMetadataConfig from './seo-pages.json'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Hub from './pages/Hub'
import Write from './pages/Write'
import IgnGenerator from './pages/IgnGenerator'
import Merch from './pages/Merch'
import NotFound from './pages/NotFound'
import NookLibraryConverter from './pages/NookLibraryConverter'
import StructuredPromptBuilder from './pages/StructuredPromptBuilder'

const siteUrl = 'https://kagenotsumi.vercel.app'
const pageMetadata: Record<string, { title: string; description: string; schemaType: string; noindex?: boolean }> = pageMetadataConfig
const socialImage = `${siteUrl}/banner.jpg`
const socialProfiles = [
  'https://www.instagram.com/kagenotsumi666/',
  'https://www.threads.com/@kagenotsumi666',
  'https://x.com/kagenotsumi',
]

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const page = pageMetadata[normalizedPath as keyof typeof pageMetadata]
    const isNotFound = !page
    const title = page?.title ?? 'Page Not Found — Kage no Tsumi'
    const description = page?.description ?? 'This page is outside the map. Return to the Kage no Tsumi hub and find your way.'
    const canonicalUrl = `${siteUrl}${normalizedPath}`

    document.title = title

    const setMeta = (attribute: 'name' | 'property', key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }
      element.content = value
    }

    setMeta('name', 'description', description)
    setMeta('name', 'robots', page?.noindex || isNotFound ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'Kage no Tsumi')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', socialImage)
    setMeta('property', 'og:image:alt', 'Kage no Tsumi — NO CAP. JUST CARRY.')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:site', '@kagenotsumi')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', socialImage)
    setMeta('name', 'twitter:image:alt', 'Kage no Tsumi — NO CAP. JUST CARRY.')

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (isNotFound) {
      canonical?.remove()
    } else {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = canonicalUrl
    }

    const structuredDataId = 'kage-route-structured-data'
    let structuredData = document.head.querySelector<HTMLScriptElement>(`script#${structuredDataId}`)
    if (isNotFound) {
      structuredData?.remove()
      return
    }

    const pageName = page.title
    const graph: Record<string, unknown>[] = [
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
        name: pageName,
        description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ]

    if (normalizedPath !== '/') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: pageName, item: canonicalUrl },
        ],
      })
    }

    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = structuredDataId
      structuredData.type = 'application/ld+json'
      document.head.appendChild(structuredData)
    }
    structuredData.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  }, [pathname])

  return null
}

export default function App() {
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <RouteMetadata />
      <Header />
      <main className="flex-1">
        <ErrorBoundary key={location.pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/ign" element={<IgnGenerator />} />
            <Route path="/nook-library-converter" element={<NookLibraryConverter />} />
            <Route path="/prompt-builder" element={<StructuredPromptBuilder />} />
            <Route path="/hub" element={<Hub />} />
            <Route path="/merch" element={<Merch />} />
            <Route path="/write" element={<Write />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
