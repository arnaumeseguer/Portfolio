import { Download, Gamepad2, Mail } from 'lucide-react'
import GridBackground from './GridBackground'
import ScrollCue from './ScrollCue'
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from './sections'
import { PAGE, PRIMARY, SECONDARY } from './styles'
import { landing } from '../data/landing'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n'
import { scrollToSection, useScrollMemory } from '../utils/useScrollMemory'
import { useView } from '../view'

// Buttons of the first screen: a bit bigger on big windows.
const BIG = 'xl:px-5 xl:py-3 xl:text-[15px]'

// `target` asks to go to one of its sections or projects; `onReached` tells it's been done.
export default function LandingPage({ onOpenFile, target, onReached }) {
  const scrollRef = useScrollMemory('home', target, onReached)
  const { lang, t } = useLanguage()
  const { simple, setSimple } = useView()
  const text = landing[lang]

  const scrollTo = (id) => scrollToSection(scrollRef.current, id)

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* grid stays put; content scrolls over it */}
      <GridBackground strength={0.6} />

      <div ref={scrollRef} className="relative h-full overflow-y-auto [container-type:inline-size]">
        <section
          id="hero"
          className={`${PAGE} flex min-h-[96%] flex-col justify-center py-12`}
        >
          {/* cqw: sizes follow the width of this pane, not of the whole window */}
          <h1 className="text-[clamp(38px,9.2cqw,180px)] font-bold leading-[1.05] tracking-tight text-ink">
            {profile.name}
          </h1>
          <p className="mt-[0.6em] text-[clamp(18px,2.3cqw,42px)] text-ink/85">{text.role}</p>
          <p className="mt-[1.5em] max-w-[58ch] text-[clamp(15px,1.45cqw,25px)] leading-relaxed text-ink/85">
            {simple ? text.taglineSimple : text.tagline}
          </p>
          <p className="mt-[1em] text-[clamp(14px,1.35cqw,22px)] text-sage">{text.availability}</p>

          <div className="mt-8 flex flex-wrap gap-3 xl:mt-11">
            <button type="button" className={`${PRIMARY} ${BIG}`} onClick={() => scrollTo('projects')}>
              {t.seeProjects}
            </button>
            {profile.cvUrl && (
              <a className={`${SECONDARY} ${BIG}`} href={profile.cvUrl} download>
                <Download size={15} /> {t.downloadCv}
              </a>
            )}
            <button type="button" className={`${SECONDARY} ${BIG}`} onClick={() => scrollTo('contact')}>
              <Mail size={15} /> {t.getInTouch}
            </button>
            <button type="button" className={`${SECONDARY} ${BIG}`} onClick={() => onOpenFile(['game.world'])}>
              <Gamepad2 size={15} /> {t.playGame}
            </button>
          </div>

          {!simple && (
            <p className="mt-7 text-[13.5px] text-dim">
              {t.notAProgrammer}{' '}
              <button
                type="button"
                className="text-ink underline decoration-faint underline-offset-4 hover:text-gold hover:decoration-gold"
                onClick={() => setSimple(true)}
              >
                {t.switchToSimple}
              </button>
            </p>
          )}
        </section>

        <ProjectsSection onOpenFile={onOpenFile} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        {/* as tall as the pane, so the last sections can also reach the top */}
        <div className="min-h-full">
          <ContactSection />
        </div>
      </div>

      <ScrollCue scrollRef={scrollRef} onClick={() => scrollTo('projects')} />
    </div>
  )
}
