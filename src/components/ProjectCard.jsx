import { Link } from 'react-router-dom'
import SkillIcon from './SkillIcon'

// One project card. If the project has a "theme" in projects.js, the card uses
// its colors and font (Wednesday's gets ketchup red, mustard, and a checkered strip).
export default function ProjectCard({ project }) {
  const t = project.theme
  const main = t?.color || 'var(--color-accent)'
  const accent = t?.accent || 'var(--color-accent-soft)'
  const titleFont = t?.font || 'var(--font-display)'

  return (
    <article
      className="flex h-full flex-col overflow-hidden rounded-[10px] border-2 border-ink bg-card"
      style={{ boxShadow: `4px 4px 0 0 ${t ? main : 'var(--color-ink)'}` }}
    >
      {/* colored header with the project name */}
      <div className="relative px-6 pb-6 pt-5 text-white" style={{ background: main }}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-white/85">{project.year}</span>
        </div>
        <h3 className="mt-3 text-4xl leading-none" style={{ fontFamily: titleFont, fontWeight: t?.fontWeight }}>
          <Link to={`/projects/${project.slug}`} className="hover:underline">
            {project.title}
          </Link>
        </h3>
      </div>
      {/* checkered strip for themed projects */}
      {t && <div className="checker border-y-2 border-ink" style={{ '--check': main }} />}

      {/* screenshot, if there is one */}
      {project.image && <img src={project.image} alt={`${project.title} screenshot`} className="w-full border-b-2 border-ink" />}

      {/* summary + tech used */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        {project.label && (
          <p className="mb-2 text-sm italic text-muted">{project.label}</p>
        )}
        <p className="leading-relaxed">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {project.tags.map((tag) => (
            <li key={tag} className="flex items-center gap-1.5 text-sm font-semibold">
              <SkillIcon name={tag} className="text-lg" />
              {tag}
            </li>
          ))}
        </ul>

        {/* buttons */}
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link to={`/projects/${project.slug}`} className="btn btn-raised text-ink" style={{ background: accent }}>
            Read more
          </Link>
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="btn">
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
