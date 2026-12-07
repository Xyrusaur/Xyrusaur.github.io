import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'

const titles: Record<string, string> = {
  '/': 'Xyrus Babao — Hardware & Software',
  '/projects': 'Projects — Xyrus Babao',
  '/about': 'About — Xyrus Babao',
}

const descriptions: Record<string, string> = {
  '/': 'Xyrus Babao is a student at Paraparaumu College building hardware and software projects, including tab5-rfhunter, a handheld wireless scanner.',
  '/projects':
    'Hardware, firmware and web builds by Xyrus Babao, including tab5-rfhunter, Surge Sentinel and the Terminal Portfolio.',
  '/about':
    'Xyrus Babao is a student at Paraparaumu College building hardware and software projects. Read his background, hobbies and the languages he has learnt.',
}

function RouteEffects() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    // GitHub Pages serves /projects/ and /about/ from directory indexes.
    // Drop the trailing slash in the address bar so titles and nav state match.
    const canonical = pathname.replace(/\/+$/, '') || '/'
    if (canonical !== pathname) {
      navigate(canonical, { replace: true })
      return
    }
    window.scrollTo({ top: 0 })
    document.title = titles[pathname] ?? titles['/']
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', descriptions[pathname] ?? descriptions['/'])
  }, [pathname, navigate])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <main className="relative z-10">
      <Routes location={location}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <div className="site-grid" aria-hidden />
      <RouteEffects />
      <Nav />
      <Pages />
      <Footer />
    </BrowserRouter>
  )
}
