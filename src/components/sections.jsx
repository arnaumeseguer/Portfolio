import { useEffect, useState } from 'react'
import { Check, Copy, FileText, Github, Globe } from 'lucide-react'
import { landing } from '../data/landing'
import { webFile } from '../data/filesystem'
import { profile, projects } from '../data/profile'
import { useLanguage } from '../i18n'
import { pick } from '../utils/pick'
import { useView } from '../view'

// The building blocks of the Home tab. The simple view reuses them, one per page.

const BUTTON = 'inline-flex items-center gap-2 rounded border px-3.5 py-2 text-[13px] transition-colors'
export const PRIMARY = `${BUTTON} border-gold bg-gold font-semibold text-black hover:bg-[#e6ba74] hover:border-[#e6ba74]`
export const SECONDARY = `${BUTTON} border-border bg-black/60 text-ink hover:border-dim`
const LINK = 'text-ink underline decoration-faint underline-offset-4 hover:text-gold hover:decoration-gold'

// In the code view, each section opens with the terminal command that would print it.
function Section({ id, command, title, children }) {
  const { simple } = useView()
  return (
    <section id={id} className="mx-auto w-full max-w-[860px] px-5 py-14 sm:px-10">
      {!simple && (
        <p className="text-[12.5px]" aria-hidden="true">
          <span className="text-sage">guest@portfolio</span>
          <span className="text-dim">:~$ {command}</span>
        </p>
      )}
      <h2 className="mb-7 mt-1.5 text-[24px] font-bold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  )
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded border border-border bg-black/60 px-2 py-0.5 text-[12px] text-skyblue">
          {item}
        </li>
      ))}
    </ul>
  )
}

function ProjectLinks({ project, onOpenFile, ownPage }) {
  const { t } = useLanguage()
  const { simple } = useView()
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.demo && (
        <button type="button" className={PRIMARY} onClick={() => onOpenFile(['projects', webFile(project)])}>
          <Globe size={15} /> {t.liveDemo}
        </button>
      )}
      {project.repo && (
        <a className={SECONDARY} href={project.repo} target="_blank" rel="noreferrer">
          <Github size={15} /> {t.sourceCode}
        </a>
      )}
      {!ownPage && (
        <button type="button" className={SECONDARY} onClick={() => onOpenFile(['projects', project.file])}>
          <FileText size={15} /> {project.featured && !simple ? project.file : t.details}
        </button>
      )}
    </div>
  )
}

// `ownPage` is true when the card is the whole page of a project, in the simple view.
function FeaturedProject({ project, onOpenFile, ownPage = false }) {
  const { lang } = useLanguage()
  const { simple } = useView()
  const name = pick(project.name, lang)
  // The simple view explains it without technical words, when the project has that text.
  const plain = simple && project.plain
  const highlights = pick(plain || project.highlights, lang)
  const highlightsTitle = !plain && pick(project.highlightsTitle, lang)
  return (
    <article className="overflow-hidden rounded-md border border-border bg-[#0b0b0e] sm:col-span-2">
      {project.image && (
        <img src={project.image} alt={name} loading="lazy" className="w-full border-b border-border" />
      )}
      <div className="p-5 sm:p-7">
        <h3 className="text-[22px] font-bold tracking-tight text-gold">{name}</h3>
        <p className="mt-2.5 max-w-[72ch] text-[15px] leading-relaxed text-ink">{pick(project.summary, lang)}</p>

        {project.flow && !simple && (
          <ol className="mt-6 flex flex-wrap items-center gap-y-2 text-[13px]">
            {project.flow.map((step, i) => (
              <li key={step} className="flex items-center">
                {i > 0 && <span className="px-2.5 text-dim" aria-hidden="true">→</span>}
                <span className="rounded border border-sage/40 px-2.5 py-1 text-sage">{step}</span>
              </li>
            ))}
          </ol>
        )}

        {highlightsTitle && (
          <h4 className="mt-6 text-[14px] font-semibold text-ink">{highlightsTitle}</h4>
        )}
        {highlights && (
          <ul className={`${highlightsTitle ? 'mt-3' : 'mt-6'} max-w-[80ch] space-y-2.5 text-[13.5px] leading-relaxed text-ink/85`}>
            {highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="text-dim" aria-hidden="true">{simple ? '•' : '-'}</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mb-6 mt-6">
          <Tags items={project.stack} />
        </div>
        <ProjectLinks project={project} onOpenFile={onOpenFile} ownPage={ownPage} />
        {project.demoNote && <p className="mt-3.5 text-[12.5px] text-dim">{pick(project.demoNote, lang)}</p>}
      </div>
    </article>
  )
}

function ProjectCard({ project, onOpenFile }) {
  const { lang } = useLanguage()
  const name = pick(project.name, lang)
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-border bg-[#0b0b0e]">
      {project.image && (
        <img src={project.image} alt={name} loading="lazy" className="w-full border-b border-border" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[16px] font-bold text-ink">{name}</h3>
        <p className="mb-5 mt-2 text-[13.5px] leading-relaxed text-ink/85">{pick(project.summary, lang)}</p>
        <div className="mb-5 mt-auto">
          <Tags items={project.stack} />
        </div>
        <ProjectLinks project={project} onOpenFile={onOpenFile} />
      </div>
    </article>
  )
}

function CopyButton({ text }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      /* clipboard blocked: the address is still there to select */
    }
  }

  const Icon = copied ? Check : Copy
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1.5 rounded border border-border px-2 py-0.5 text-[12px] hover:border-dim ${
        copied ? 'text-sage' : 'text-dim hover:text-ink'
      }`}
      onClick={copy}
    >
      <Icon size={12} /> <span aria-live="polite">{copied ? t.copied : t.copy}</span>
    </button>
  )
}

function SkillList() {
  const { t } = useLanguage()
  return (
    <dl className="space-y-3.5">
      {Object.entries(profile.skills).map(([group, items]) => (
        <div key={group} className="gap-4 sm:flex">
          <dt className="mb-1.5 w-[130px] shrink-0 text-[13px] text-dim sm:mb-0 sm:pt-0.5">{t.stack[group]}</dt>
          <dd>
            <Tags items={items} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function ProjectsSection({ onOpenFile }) {
  const { t } = useLanguage()
  return (
    <Section id="projects" command="ls projects" title={t.projects}>
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p) =>
          p.featured ? (
            <FeaturedProject key={p.file} project={p} onOpenFile={onOpenFile} />
          ) : (
            <ProjectCard key={p.file} project={p} onOpenFile={onOpenFile} />
          )
        )}
      </div>
    </Section>
  )
}

export function ProjectSection({ project, onOpenFile }) {
  return (
    <div className="mx-auto w-full max-w-[860px] px-5 py-14 sm:px-10">
      <FeaturedProject project={project} onOpenFile={onOpenFile} ownPage />
    </div>
  )
}

export function AboutSection({ withSkills = false }) {
  const { lang, t } = useLanguage()
  return (
    <Section id="about" command="cat about.md" title={t.about}>
      <div className="max-w-[68ch] space-y-4 text-[14.5px] leading-relaxed text-ink/90">
        {landing[lang].about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {withSkills && (
        <div className="mt-9">
          <SkillList />
        </div>
      )}
    </Section>
  )
}

export function SkillsSection() {
  const { t } = useLanguage()
  return (
    <Section id="skills" command="cat skills.json" title={t.skills}>
      <SkillList />
    </Section>
  )
}

export function ExperienceSection() {
  const { lang, t } = useLanguage()
  return (
    <Section id="experience" command="cat experience.md" title={t.experience}>
      <ul className="space-y-5 border-l border-border pl-5">
        {profile.experience.map((e) => (
          <li key={e.title.en}>
            <h3 className="text-[14.5px] font-semibold text-ink">{pick(e.title, lang)}</h3>
            <p className="mt-1 text-[13px] text-dim">{pick(e.detail, lang)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function ContactSection() {
  const { lang, t } = useLanguage()
  return (
    <Section id="contact" command="cat contact.txt" title={t.contact}>
      <p className="mb-7 max-w-[60ch] text-[14.5px] leading-relaxed text-ink/90">{landing[lang].contact}</p>
      <ul className="space-y-4 text-[14px]">
        {profile.contact.map((c) => {
          const external = c.href.startsWith('http')
          return (
            <li key={c.name} className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="w-full text-[13px] text-dim sm:w-[88px]">{t.contactNames[c.name] ?? c.name}</span>
              <a
                href={c.href}
                target={external ? '_blank' : undefined}
                rel="noreferrer"
                className={`break-all ${LINK}`}
              >
                {c.label}
              </a>
              {c.copy && <CopyButton text={c.label} />}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

export function HowItWorksSection() {
  const { t } = useLanguage()
  return (
    <Section id="how" command="cat README.md" title={t.howItWorks}>
      <ul className="max-w-[68ch] space-y-4 text-[14.5px] leading-relaxed text-ink/90">
        {t.howItWorksItems.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="text-gold" aria-hidden="true">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
