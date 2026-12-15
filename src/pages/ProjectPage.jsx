import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import SkillIcon from '../components/SkillIcon'

// A project's own page, laid out like a good README:
// title + one-line intro, why I built it, the question it answers,
// what it found (screenshots), how it works (stage by stage), what went wrong, built with.

// Section with a serif heading. Sections are split by a thin rule instead of boxes.
function Section({ title, children }) {
  return (
    <section className="mt-12 border-t border-line pt-8">
      <h2 className="comic-title mb-5 text-3xl">{title}</h2>
      {children}
    </section>
  )
}

export default function ProjectPage() {
  // Read the slug out of the URL, then find the matching project
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center">
        <p className="font-display text-4xl">Can't find that project.</p>
        <Link to="/projects" className="mt-4 text-accent underline">Back to projects</Link>
      </main>
    )
  }

  const t = project.theme

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-12">
      <Link to="/projects" className="text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline">Back to all projects</Link>

      {/* ---------- Title ---------- */}
      <h1
        className="mt-5 text-5xl leading-none sm:text-6xl"
        style={{ fontFamily: t?.font || 'var(--font-display)', fontWeight: t?.fontWeight, color: t?.color }}
      >
        {project.title}
      </h1>
      <p className="mt-4 text-xl leading-snug">{project.summary}</p>

      {project.intro && <p className="mt-3">{project.intro}</p>}

      <div className="mt-7 flex flex-wrap gap-3">
        {project.links.live && (
          <a href={project.links.live} target="_blank" rel="noreferrer" className="btn btn-primary">Try the live demo</a>
        )}
        {project.links.code && (
          <a href={project.links.code} target="_blank" rel="noreferrer" className="btn">Source code</a>
        )}
      </div>

      {/* single image at the top, only if there's no screenshots section below */}
      {project.image && !project.screenshots?.length && (
        <img src={project.image} alt={`${project.title} dashboard`} className="mt-10 w-full rounded-[10px] border-2 border-ink" />
      )}

      {/* ---------- Why I built it ---------- */}
      <Section title="Why I built it">
        <p className="text-lg leading-relaxed">{project.problem}</p>
      </Section>

      {/* ---------- The question it answers (one callout in the project's color) ---------- */}
      {project.question && (
        <Section title="The question it answers">
          <blockquote>
            <p className="font-display text-3xl leading-snug">"{project.question}"</p>
          </blockquote>
          {project.questionNote && <p className="mt-4 text-lg leading-relaxed">{project.questionNote}</p>}
        </Section>
      )}

      {/* ---------- What it found: real dashboard screenshots ---------- */}
      {project.screenshots?.length > 0 && (
        <Section title="What it found">
          {/* screenshots run wider than the text on big screens so the charts are readable; click for full size */}
          <div className="space-y-10 lg:-mx-28">
            {project.screenshots.map((shot) => (
              <figure key={shot.src}>
                <a href={shot.src} target="_blank" rel="noreferrer" title="Open full size">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="w-full rounded-[10px] border-2 border-ink"
                  />
                </a>
                <figcaption className="mt-4 text-lg leading-relaxed lg:mx-28">
                  {shot.lead && <span className="block font-semibold">{shot.lead}</span>}
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm font-semibold text-accent hover:underline">
              Try it yourself on the live dashboard
            </a>
          )}
        </Section>
      )}

      {/* ---------- How it works: numbered stages joined by a line ---------- */}
      {project.pipeline?.length > 0 && (
        <Section title="How it works">
          <ol className="relative">
            {project.pipeline.map((stage, i) => (
              <li key={stage.name} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-7 last:pb-0">
                {/* the line connecting each number to the next */}
                {i < project.pipeline.length - 1 && (
                  <span aria-hidden className="absolute bottom-0 left-[1.2rem] top-10 w-px bg-ink/25" />
                )}
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-card font-display text-lg font-semibold">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <p className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-display text-xl font-semibold">{stage.name}</span>
                    <span className="text-sm text-muted">{stage.tech}</span>
                  </p>
                  <p className="mt-1 leading-relaxed">{stage.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* ---------- What went wrong (and how I fixed it) ---------- */}
      {project.fixes?.length > 0 && (
        <Section title="What went wrong">
          <ul className="space-y-6">
            {project.fixes.map((f) => (
              <li key={f.title}>
                <p className="font-semibold">{f.title}</p>
                <p className="mt-1 leading-relaxed">{f.text}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ---------- Built with ---------- */}
      {project.stack?.length > 0 && (
        <Section title="Built with">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="flex items-center gap-1.5 rounded-md border border-line bg-card px-3 py-1 text-sm font-medium">
                <SkillIcon name={s} className="text-base" />
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}
    </main>
  )
}
