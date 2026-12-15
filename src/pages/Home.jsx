import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { about, story } from '../data/about'
import { projects } from '../data/projects'
import SkillIcon from '../components/SkillIcon'

// Home page, in the order the story needs (from the articles):
// 1. who I am (name + headline), 2. my latest work, shown, 3. internships and school.

export default function Home() {
  const project = projects[0]
  const theme = project?.theme
  const lookingFor = about.facts.find((f) => f.label === 'Looking for')?.value
  const internships = story.find((s) => s.wins)
  const school = story.find((s) => s.classes)
  const h = profile.headline

  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-10 sm:pt-14">
      {/* ---------- 1. Intro: name, headline, buttons ---------- */}
      <section className="panel panel-pop overflow-hidden">
        {/* The most important line for a recruiter: a solid band across the top of the intro */}
        <p className="border-b-2 border-ink bg-accent px-6 py-3 text-base font-semibold text-white sm:px-10 sm:text-lg">
          Open to {lookingFor ?? 'internships'}
        </p>
        <div className="px-6 py-8 sm:px-10 sm:py-10">
        <h1 className="break-words font-display text-[2.6rem] leading-[0.95] sm:text-6xl">
          {profile.legalName || profile.name}
        </h1>
        {/* drawn underline under the name (draws in once, see DESIGN.md) */}
        <svg viewBox="0 0 220 14" className="mt-1 w-56 sm:w-72" fill="none" aria-hidden>
          <path
            className="draw-in"
            d="M2 9 C30 3 50 13 80 7 S130 3 160 8 S200 10 218 5"
            stroke="var(--color-accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Headline: what I study and work on, then where I've worked, with the real logos */}
        {h && (
          <div className="mt-5">
            <p className="flex flex-col gap-1 text-base font-medium sm:flex-row sm:text-lg sm:flex-wrap sm:items-center sm:gap-x-3">
              <span>{h.school}</span>
              <span aria-hidden className="hidden h-4 w-px bg-ink/30 sm:block" />
              <span>{h.focus}</span>
            </p>
            {h.previously?.length > 0 && (
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
                Previously at
                {h.previously.map((co, i) => (
                  <span key={co.name} className="flex items-center gap-1.5 font-medium text-ink">
                    {i > 0 && <span className="mr-0.5 font-normal text-muted">and</span>}
                    <span className={`grid h-6 w-6 place-items-center overflow-hidden rounded-md border border-line p-0.5 ${co.dark ? 'bg-[#0d0d0d]' : 'bg-white'}`}>
                      <img src={co.logo} alt="" className="max-h-full max-w-full object-contain" />
                    </span>
                    {co.name}
                  </span>
                ))}
              </p>
            )}
          </div>
        )}
        {profile.tagline && <p className="mt-5 max-w-xl text-xl leading-snug">{profile.tagline}</p>}

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex flex-wrap gap-3">
            <Link to="/projects" className="btn btn-primary">See my work</Link>
            {profile.links.resume && (
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn">Resume</a>
            )}
            <Link to="/contact" className="btn">Contact me</Link>
          </div>
        </div>
        </div>
      </section>

      {/* ---------- 2. Latest project: the one "fancy" thing on the page ---------- */}
      {project && (
        <section className="mt-20">
          <h2 className="comic-title text-4xl">Latest project</h2>
          <div
            className="panel panel-pop relative mt-6 overflow-hidden text-white"
            style={{ background: theme?.color || 'var(--color-accent)' }}
          >
            <div className="grid gap-8 p-6 pb-12 sm:p-8 sm:pb-14 lg:grid-cols-[1.25fr_1fr] lg:items-start">
              {/* left: what it is */}
              <div>
                <p className="text-sm text-white/80">{project.label}</p>
                <h3
                  className="mt-2 text-4xl leading-none sm:text-5xl"
                  style={{ fontFamily: theme?.font, fontWeight: theme?.fontWeight }}
                >
                  {project.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-white/95">{project.summary}</p>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/25 pt-4">
                  {project.tags.map((tag) => (
                    <li key={tag} className="flex items-center gap-1.5 text-sm font-semibold">
                      <SkillIcon name={tag} mono className="text-lg" />
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.live && (
                    <a href={project.links.live} target="_blank" rel="noreferrer" className="btn text-ink">
                      Try the live demo
                    </a>
                  )}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="btn btn-raised text-ink"
                    style={{ background: theme?.accent }}
                  >
                    Read the case study
                  </Link>
                </div>
              </div>

              {/* right: the pipeline drawn as a receipt from Wednesday's */}
              {project.pipeline?.length > 0 && <Receipt project={project} />}
            </div>

            {/* checkered strip along the bottom, like fast food paper */}
            <div aria-hidden className="checker absolute inset-x-0 bottom-0 border-t-2 border-ink" style={{ '--check': '#b82720' }} />
          </div>
        </section>
      )}

      {/* ---------- 3. Internships and school: open columns, no cards ---------- */}
      <section className="mt-20 grid gap-12 md:grid-cols-2 md:gap-14">
        {internships && (
          <div className="border-t-2 border-ink pt-5">
            <h2 className="comic-title text-3xl">Internships</h2>
            <ul className="mt-5 space-y-5">
              {internships.wins.map((w) => (
                <li key={w.org} className="flex items-start gap-4">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg border border-line p-1.5 ${w.dark ? 'bg-[#0d0d0d]' : 'bg-white'}`}>
                    <img src={w.logo} alt={`${w.org} logo`} className="max-h-full max-w-full object-contain" />
                  </span>
                  <span className="leading-relaxed">
                    <span className="font-semibold">{w.org}</span>
                    <span className="block text-sm text-muted">{w.role}, {w.when}</span>
                    <span className="mt-0.5 block">{w.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/experience" className="mt-6 inline-block text-sm font-semibold text-accent hover:underline">
              More on both internships
            </Link>
          </div>
        )}

        {school && (
          <div className="border-t-2 border-ink pt-5">
            <h2 className="comic-title text-3xl">School</h2>
            <p className="mt-5 leading-relaxed">
              <span className="font-semibold">{school.title}</span>
              <span className="block text-sm text-muted">{school.when}</span>
            </p>
            <p className="mt-4 text-sm text-muted">Most relevant classes</p>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {school.classes.map((c) => (
                <li key={c} className="py-2 text-sm">{c}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  )
}

// The project's pipeline drawn as a fast food receipt: each stage is a line item,
// the tech is the "price". It's a diagram of the real system, in Wednesday's style.
function Receipt({ project }) {
  return (
    <figure
      className="receipt mx-auto w-full max-w-sm bg-white px-6 pb-9 pt-6 text-ink"
      aria-label={`How ${project.title} works, step by step`}
    >
      <p className="text-center text-lg font-bold" style={{ fontFamily: project.theme?.font }}>
        Wednesday's
      </p>
      <p className="text-center text-sm text-muted">Daily sales pipeline</p>

      <ol className="mt-4 border-t border-dashed border-ink/40 pt-3 text-sm">
        {project.pipeline.map((stage, i) => (
          <li key={stage.name} className="flex items-baseline gap-2 py-1">
            <span className="w-4 tabular-nums text-muted">{i + 1}</span>
            <span className="font-semibold">{stage.name}</span>
            <span aria-hidden className="mx-1 flex-1 border-b border-dotted border-ink/40" />
            <span className="text-right text-muted">{stage.short || stage.tech}</span>
          </li>
        ))}
      </ol>

      <p className="mt-3 flex items-baseline justify-between border-t border-dashed border-ink/40 pt-3 text-sm font-bold">
        <span>Status</span>
        <span>{project.links.live ? 'Live' : 'In progress'}</span>
      </p>
      <p className="mt-1 text-center text-xs text-muted">Runs every day on Azure</p>
    </figure>
  )
}
