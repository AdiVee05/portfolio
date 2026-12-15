import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span className="text-ink">© {new Date().getFullYear()} {profile.legalName || profile.name}</span>
        <a href={`mailto:${profile.links.email}`} className="hover:text-accent">{profile.links.email}</a>
      </div>
    </footer>
  )
}
