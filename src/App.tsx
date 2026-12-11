import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Hub from './pages/Hub'
import Write from './pages/Write'
import IgnGenerator from './pages/IgnGenerator'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ign" element={<IgnGenerator />} />
          <Route path="/hub" element={<Hub />} />
          <Route path="/write" element={<Write />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
