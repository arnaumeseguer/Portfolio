import { useRef } from 'react'
import { Download, Gamepad2, Mail } from 'lucide-react'
import GridBackground from './GridBackground'
import { AboutSection, ContactSection, ExperienceSection, PRIMARY, ProjectsSection, SECONDARY } from './sections'
import { landing } from '../data/landing'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n'
import { useView } from '../view'

export default function LandingPage({ onOpenFile }) {
  const scrollRef = useRef(null)
  const { lang, t } = useLanguage()
  const { simple, setSimple } = useView()
  const text = landing[lang]

  function scrollTo(id) {
    const root = scrollRef.current
    const el = root?.querySelector(`#${id}`)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (el) root.scrollTo({ top: el.offsetTop, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* grid stays put; content scrolls over it */}
      <GridBackground className="opacity-60" />

      <div ref={scrollRef} className="relative h-full overflow-y-auto">
        <section
          id="hero"
          className="mx-auto flex min-h-[92%] w-full max-w-[860px] flex-col justify-center px-5 py-12 sm:px-10"
        >
          <p className="mb-2 text-[14px] text-gold">{text.greeting}</p>
          <h1 className="text-[clamp(34px,6.5vw,64px)] font-bold leading-[1.05] tracking-tight text-ink">
            {profile.name}
          </h1>
          <p className="mt-3 text-[clamp(16px,2vw,20px)] text-ink/85">{text.role}</p>
          <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-ink/85">
            {simple ? text.taglineSimple : text.tagline}
          </p>
          <p className="mt-4 text-[14px] text-sage">{text.availability}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className={PRIMARY} onClick={() => scrollTo('projects')}>
              {t.seeProjects}
            </button>
            {profile.cvUrl && (
              <a className={SECONDARY} href={profile.cvUrl} download>
                <Download size={15} /> {t.downloadCv}
              </a>
            )}
            <button type="button" className={SECONDARY} onClick={() => scrollTo('contact')}>
              <Mail size={15} /> {t.getInTouch}
            </button>
            <button type="button" className={SECONDARY} onClick={() => onOpenFile(['game.world'])}>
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
        <AboutSection withSkills />
        <ExperienceSection />
        <ContactSection />
      </div>
    </div>
  )
}
