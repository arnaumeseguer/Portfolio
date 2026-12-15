import { useScrollMemory } from '../utils/useScrollMemory'
import GridBackground from './GridBackground'
import { HowItWorksSection } from './sections'

// `view` comes from each file in data/filesystem.js
const PAGES = {
  how: HowItWorksSection,
}

// The simple view of a file that isn't in the Home tab: a designed page instead of its text.
export default function SimplePage({ id, view }) {
  const Page = PAGES[view]
  const scrollRef = useScrollMemory(id)
  return (
    <div className="absolute inset-0 overflow-hidden">
      <GridBackground className="opacity-60" />
      <div ref={scrollRef} className="relative h-full overflow-y-auto">
        <Page />
      </div>
    </div>
  )
}
