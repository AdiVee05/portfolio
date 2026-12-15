import { projects } from '../data/projects'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'

export default function Projects() {
  return (
    <main className="mx-auto max-w-5xl px-5 pb-24">
      <PageHeader title="Stuff I've built" />
      <div className={`grid gap-7 ${projects.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </main>
  )
}
