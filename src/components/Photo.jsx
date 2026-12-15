import { useState } from 'react'
import { profile } from '../data/profile'

// Your photo with a simple border. Saved as public/me.jpg (profile.photo).
// If the file is missing, nothing shows and the page falls back to text only.
// className sets its size; onMissing lets the page know there's no photo.
export default function Photo({ className = '', aspect = 'aspect-square', onMissing }) {
  const [failed, setFailed] = useState(false)
  if (!profile.photo || failed) return null
  return (
    <div className={`${aspect} overflow-hidden rounded-[10px] border-2 border-ink bg-accent-soft ${className}`}>
      <img
        src={profile.photo}
        alt={`Photo of ${profile.legalName || profile.name}`}
        className="h-full w-full object-cover"
        onError={() => {
          setFailed(true)
          onMissing?.()
        }}
      />
    </div>
  )
}
