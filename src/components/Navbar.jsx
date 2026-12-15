import { Link, NavLink } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaRegFileAlt } from 'react-icons/fa'
import { profile } from '../data/profile'

const LINKS = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

// Page links. NavLink knows if it's the current page, so we can highlight it.
function PageLinks() {
  return LINKS.map((l) => (
    <NavLink
      key={l.to}
      to={l.to}
      className={({ isActive }) =>
        `px-1 py-1 text-sm font-semibold underline-offset-[6px] decoration-2 transition ${
          isActive ? 'underline decoration-accent' : 'text-muted hover:text-ink'
        }`
      }
    >
      {l.label}
    </NavLink>
  ))
}

// Resume button (with a label, so recruiters spot it), then round icon buttons for GitHub and LinkedIn
function SocialLinks() {
  return (
    <>
      {profile.links.resume && (
        <a href={profile.links.resume} target="_blank" rel="noreferrer"
          className="flex h-9 items-center gap-1.5 rounded-lg border-[1.5px] border-ink bg-card px-3.5 text-sm font-semibold transition hover:bg-ink hover:text-paper">
          <FaRegFileAlt /> Resume
        </a>
      )}
      <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"
        className="grid h-9 w-9 place-items-center rounded-lg border-[1.5px] border-ink bg-card text-lg transition hover:bg-ink hover:text-paper">
        <FaGithub />
      </a>
      <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
        className="grid h-9 w-9 place-items-center rounded-lg border-[1.5px] border-ink bg-card text-lg transition hover:bg-ink hover:text-paper">
        <FaLinkedin />
      </a>
    </>
  )
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-2.5">
        {/* Logo: AV monogram in a square. Flips to dark on hover. */}
        <Link
          to="/"
          aria-label={`${profile.legalName}, home`}
          className="grid h-10 w-10 place-items-center rounded-lg border-2 border-ink bg-card font-display text-lg font-semibold leading-none tracking-tight transition-colors duration-150 hover:bg-ink hover:text-paper"
        >
          AV
        </Link>
        {/* page links: in the bar on bigger screens */}
        <div className="hidden items-center gap-1 md:flex">
          <PageLinks />
        </div>
        <div className="flex items-center gap-2">
          <SocialLinks />
        </div>
      </nav>
      {/* page links: their own row on phones */}
      <div className="flex justify-center gap-1 border-t-2 border-ink/10 px-3 py-1.5 md:hidden">
        <PageLinks />
      </div>
    </header>
  )
}
