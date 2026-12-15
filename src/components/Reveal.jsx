// Used to fade every section in on scroll. That "fade-and-slide on everything" is one of the
// most common AI-site tells, so it's off now: Reveal just renders its children.
// (Kept as a component so the pages didn't need rewriting.)
export default function Reveal({ children, className = '' }) {
  return <div className={className}>{children}</div>
}
