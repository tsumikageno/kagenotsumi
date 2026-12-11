import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Hub from './pages/Hub'
import Write from './pages/Write'
import IgnGenerator from './pages/IgnGenerator'
import Merch from './pages/Merch'

const siteUrl = 'https://kagenotsumi.vercel.app'

const pageMetadata: Record<string, { title: string; description: string; noindex?: boolean }> = {
  '/': {
    title: 'Kage no Tsumi — NO CAP. JUST CARRY.',
    description: 'The official Kage no Tsumi hub. Explore gaming tools, the IGN generator, and a story world built under one name.',
  },
  '/about': {
    title: 'About Kage no Tsumi — The Player Behind the Name',
    description: 'Meet Kage no Tsumi, explore the player profile, and find official social links and projects.',
  },
  '/ign': {
    title: 'IGN Generator — Kage no Tsumi',
    description: 'Create gaming names with the Kage no Tsumi IGN Generator. Choose a role, add a word, and roll names for your next game identity.',
  },
  '/hub': {
    title: 'Story Hub — The Shadow Left Behind',
    description: 'Read the Kage no Tsumi chronicle: The First Sin, The Boy Who Left the Shadows, and 147 Marks.',
  },
  '/merch': {
    title: 'Merch — Kage no Tsumi | No Cap. Just Carry.',
    description: 'Explore the first Kage no Tsumi merchandise concept: a minimal black tee with a quiet chest mark and a bold back statement. Official drop coming soon.',
  },
  '/write': {
    title: 'Write a Community Story — Kage no Tsumi',
    description: 'Contribute a community side story to the Kage no Tsumi Story Hub.',
    noindex: true,
  },
}

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pageMetadata[pathname] ?? pageMetadata['/']
    const canonicalUrl = `${siteUrl}${pathname === '/' ? '/' : pathname}`

    document.title = page.title

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        const isProperty = selector.includes('[property=')
        const key = isProperty ? 'property' : 'name'
        const content = selector.slice(selector.indexOf('="') + 2, -2)
        element.setAttribute(key, content)
        document.head.appendChild(element)
      }
      element.setAttribute(attribute, value)
    }

    setMeta('meta[name="description"]', 'content', page.description)
    setMeta('meta[name="robots"]', 'content', page.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    setMeta('meta[property="og:title"]', 'content', page.title)
    setMeta('meta[property="og:description"]', 'content', page.description)
    setMeta('meta[property="og:url"]', 'content', canonicalUrl)
    setMeta('meta[name="twitter:title"]', 'content', page.title)
    setMeta('meta[name="twitter:description"]', 'content', page.description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }, [pathname])

  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <RouteMetadata />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ign" element={<IgnGenerator />} />
          <Route path="/hub" element={<Hub />} />
          <Route path="/merch" element={<Merch />} />
          <Route path="/write" element={<Write />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
