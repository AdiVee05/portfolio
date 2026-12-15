import { useState } from 'react'
import { about, school, skills, clubs } from '../data/about'
import PageHeader from '../components/PageHeader'
import OrgCard from '../components/OrgCard'
import Reveal from '../components/Reveal'
import SkillIcon from '../components/SkillIcon'
import Photo from '../components/Photo'

// Section heading
function Heading({ children }) {
  return (
    <h2 className="comic-title mb-6 mt-20 text-4xl">
      {children}
    </h2>
  )
}

export default function About() {
  // if public/me.jpg isn't there yet, the photo hides and the bio takes the full width
  const [hasPhoto, setHasPhoto] = useState(true)

  return (
    <main className="mx-auto max-w-5xl px-5 pb-24">
      <PageHeader title="About me" />

      {/* Photo on the left, bio right next to it. No card around the text. */}
      <Reveal>
        <div className={`grid items-center gap-8 md:gap-12 ${hasPhoto ? 'md:grid-cols-[300px_1fr]' : 'max-w-3xl'}`}>
          <Photo className="w-full max-w-[260px] md:max-w-none" onMissing={() => setHasPhoto(false)} />
          <div>
            <div className="space-y-5 text-lg leading-relaxed">
              {about.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-5">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-sm text-muted">{f.label}</dt>
                  <dd className="mt-0.5 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>

      <Heading>School</Heading>
      <Reveal>
        <OrgCard item={school} />
      </Reveal>

      <Heading>Skills</Heading>
      {/* A ruled list, not four cards: group name on the left, tools on the right */}
      <div className="border-b border-ink">
        {skills.map((s) => (
          <Reveal key={s.group}>
            <div className="grid gap-3 border-t border-ink py-5 md:grid-cols-[220px_1fr] md:gap-8">
              <h3 className="font-display text-xl">{s.group}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span key={item} className="flex items-center gap-1.5 rounded-md border border-line bg-card px-3 py-1 text-sm font-medium">
                    <SkillIcon name={item} className="text-base" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Heading>Clubs and leadership</Heading>
      <div className="grid gap-8 md:grid-cols-2">
        {clubs.map((club, i) => (
          <Reveal key={club.company} delay={(i % 2) * 100}>
            <OrgCard item={club} />
          </Reveal>
        ))}
      </div>
    </main>
  )
}
