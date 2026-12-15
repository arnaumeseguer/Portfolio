import GridBackground from './GridBackground'
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  HowItWorksSection,
  ProjectSection,
  SkillsSection,
} from './sections'

// `view` comes from each file in data/filesystem.js
const PAGES = {
  about: AboutSection,
  contact: ContactSection,
  experience: ExperienceSection,
  how: HowItWorksSection,
  project: ProjectSection,
  skills: SkillsSection,
}

// The simple view of a file: a designed page, like a piece of the Home tab, instead of its text.
export default function SimplePage({ view, project, onOpenFile }) {
  const Page = PAGES[view]
  return (
    <div className="absolute inset-0 overflow-hidden">
      <GridBackground className="opacity-60" />
      <div className="relative h-full overflow-y-auto">
        <Page project={project} onOpenFile={onOpenFile} />
      </div>
    </div>
  )
}
