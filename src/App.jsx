import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import ProjectPage from './pages/ProjectPage'
import Contact from './pages/Contact'
import { projects } from './data/projects'

// Browser tab title for each page
const TITLES = {
  '/': 'Aditya Veeramony | Computer Engineering at Texas A&M',
  '/about': 'About | Aditya Veeramony',
  '/experience': 'Experience | Aditya Veeramony',
  '/projects': 'Projects | Aditya Veeramony',
  '/contact': 'Contact | Aditya Veeramony',
}

// Each page gets its own URL. Clicking a link swaps the page instead of scrolling.
function AnimatedRoutes() {
  const location = useLocation()

  // jump to the top and set the tab title whenever the page changes
  useEffect(() => {
    window.scrollTo(0, 0)
    const project = projects.find((p) => location.pathname === `/projects/${p.slug}`)
    document.title = project ? `${project.title} | Aditya Veeramony` : TITLES[location.pathname] || 'Aditya Veeramony'
  }, [location.pathname])

  return (
    // "key" changes on every page, so the fade-in animation replays each time
    <div key={location.pathname} className="page-enter">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-32 text-center">
      <p className="font-display text-7xl text-accent">404</p>
      <p className="mt-4 text-lg text-muted">This page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block font-medium text-accent underline">Go home</Link>
    </main>
  )
}

export default function App() {
  return (
    // HashRouter puts pages after a # in the URL (/#/about),
    // which works on any static host with zero server config.
    <HashRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">
          <AnimatedRoutes />
        </div>
        <Footer />
      </div>
    </HashRouter>
  )
}
