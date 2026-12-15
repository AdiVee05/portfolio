import { useState } from 'react'
import { FaHamburger, FaCog, FaCheck, FaFlask, FaHandsHelping } from 'react-icons/fa'

// How bright a color is, 0 (black) to 255 (white)
function brightness(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255
  return 0.299 * r + 0.587 * g + 0.114 * b
}

// Big logo badge. Falls back to text (or the first letter) if the image is missing.
function Badge({ item, color }) {
  const [failed, setFailed] = useState(false)
  const showImg = item.badge && !failed
  return (
    <div
      className={`flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 border-ink ${
        showImg && item.badgeFull ? '' : item.badgeBg ? 'p-4' : 'p-2.5'
      }`}
      style={{ background: item.badgeBg || '#ffffff' }}
    >
      {showImg ? (
        <img
          src={item.badge}
          alt={`${item.company} logo`}
          className={item.badgeFull ? 'h-full w-full object-cover' : 'block max-h-full max-w-full object-contain'}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-center text-3xl font-bold leading-none" style={{ color, fontFamily: item.nameFont }}>
          {item.badgeText || item.company[0].toUpperCase()}
        </span>
      )}
    </div>
  )
}

// The little marker in front of each bullet, picked per brand
function Marker({ type, color, logo }) {
  const cls = 'mt-[3px] shrink-0 text-base'
  if (type === 'burger') return <FaHamburger className={cls} style={{ color }} aria-hidden />
  if (type === 'gear') return <FaCog className={cls} style={{ color }} aria-hidden />
  if (type === 'check') return <FaCheck className={cls} style={{ color }} aria-hidden />
  if (type === 'flask') return <FaFlask className={cls} style={{ color }} aria-hidden />
  if (type === 'hands') return <FaHandsHelping className={cls} style={{ color }} aria-hidden />
  if (type === 'logo' && logo) return <img src={logo} alt="" aria-hidden className="mt-0.5 h-5 w-5 shrink-0 rounded-md border border-ink/30 object-cover" />
  if (type === 'sunburst') return <img src="logos/leonardo-icon.svg" alt="" aria-hidden className="mt-[3px] h-4 w-4 shrink-0" />
  return <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden />
}

// Card for one job, club, or school, themed in the org's brand (see the notes in data/about.js)
export default function OrgCard({ item }) {
  const [wordmarkFailed, setWordmarkFailed] = useState(false)
  const main = item.color || '#22502e'
  const accent = item.accent || main
  // black-ish brands use their accent for the shadow and markers; colorful ones use their main color
  const pop = brightness(main) < 50 && item.accent ? accent : main
  const pillText = brightness(pop) < 120 ? '#ffffff' : '#111111'

  return (
    <div className="overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-card">
      {/* ---------- brand header ---------- */}
      <div className="relative overflow-hidden" style={{ background: item.band || main, borderBottom: '2px solid var(--color-ink)' }}>
        {item.bg && (
          <>
            <img src={item.bg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
            {/* tint over the photo: a fade (solid behind the text, clear on the right) or an even layer */}
            <div
              className="absolute inset-0"
              style={
                item.bgFade
                  ? { background: `linear-gradient(90deg, ${main} 0%, ${main} 38%, ${main}99 62%, ${main}22 100%)` }
                  : { background: main, opacity: brightness(main) < 50 ? 0.7 : 0.82 }
              }
            />
          </>
        )}
        {/* dots fading in from the right (item.dots) */}
        {item.dots && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(${item.dotColor || 'rgba(255,255,255,0.22)'} 1.3px, transparent 1.7px)`,
              backgroundSize: '12px 12px',
              maskImage: 'linear-gradient(90deg, transparent 20%, black 85%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 20%, black 85%)',
            }}
          />
        )}
        <div className="relative flex flex-col items-start gap-4 px-5 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-7">
          <Badge item={item} color={main} />
          <div className="min-w-0 text-white">
            {item.wordmark && !wordmarkFailed ? (
              <img
                src={item.wordmark}
                alt={item.company}
                className="h-10 w-auto max-w-full object-contain object-left drop-shadow-[2px_2px_0_rgba(0,0,0,0.35)] sm:h-12"
                onError={() => setWordmarkFailed(true)}
              />
            ) : (
              <h3
                className={`font-bold leading-none [text-shadow:2px_2px_0_rgba(0,0,0,0.3)] ${item.nameSmall ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'}`}
                style={{ fontFamily: item.nameFont || 'var(--font-display)' }}
              >
                {item.company}
              </h3>
            )}
            {item.subtitle && <p className="mt-2 font-semibold text-white/90">{item.subtitle}</p>}
            <p className="mt-1 text-sm text-white/75">{item.location}</p>
          </div>
        </div>
      </div>

      {/* ---------- details ---------- */}
      <div className="p-5 sm:px-7">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-display text-2xl leading-tight">{item.role}</p>
          <span
            className="self-start whitespace-nowrap rounded-md border-2 border-ink px-3 py-0.5 text-xs font-semibold sm:self-auto"
            style={{ background: pop, color: pillText }}
          >
            {item.dates}
          </span>
        </div>

        {/* chips (used by the school card for classes) */}
        {item.chips && (
          <>
            {item.chipsLabel && <p className="mt-4 text-sm font-semibold text-muted">{item.chipsLabel}</p>}
            <div className="mt-2 flex flex-wrap gap-2">
              {item.chips.map((c) => (
                <span key={c} className="rounded-lg border border-line bg-paper px-3 py-1 text-sm font-medium">
                  {c}
                </span>
              ))}
            </div>
          </>
        )}

        {item.bullets && (
          <ul className="mt-3 space-y-2.5">
            {item.bullets.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed">
                <Marker type={item.bullet} color={item.bullet === 'flask' ? accent : pop} logo={item.badge} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
