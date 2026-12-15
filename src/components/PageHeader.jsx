// Header at the top of every page: a big serif title,
// plus an optional short line under it.
export default function PageHeader({ title, subtitle }) {
  return (
    <header className="pb-10 pt-14 sm:pt-16">
      <h1 className="comic-title text-6xl sm:text-7xl">
        {title}
      </h1>
      {subtitle && <p className="mt-4 max-w-xl font-display text-2xl text-muted">{subtitle}</p>}
    </header>
  )
}
