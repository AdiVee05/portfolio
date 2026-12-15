import { experience } from '../data/about'
import PageHeader from '../components/PageHeader'
import OrgCard from '../components/OrgCard'
import Reveal from '../components/Reveal'

export default function Experience() {
  return (
    <main className="mx-auto max-w-5xl px-5 pb-24">
      <PageHeader title="Where I've worked" />

      {/* One card per job, newest first. The dates on each card show the order. */}
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={job.company}>
            <Reveal>
              <OrgCard item={job} />
            </Reveal>
          </li>
        ))}
      </ol>
    </main>
  )
}
