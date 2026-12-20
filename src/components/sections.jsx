import { useEffect, useState } from 'react'
import { Check, Copy, FileText, Github } from 'lucide-react'
import { readContent } from '../data/content'
import { projectId } from '../data/filesystem'
import { profile, projects } from '../data/profile'
import { useLanguage } from '../i18n'
import { splitTitle } from '../utils/markdown'
import { useView } from '../view'
import Markdown from './Markdown'
import { LINK, PAGE, SECONDARY, TAG } from './styles'

// The building blocks of the Home tab, and of the simple view's own pages. Each one is a file
// of src/content, converted: like the preview of an editor.

const TEXT = 'text-[14.5px] text-ink/90'

// In the code view, each section opens with the terminal command that would print it.
function Section({ id, command, title, children }) {
  const { simple } = useView()
  return (
    <section id={id} className={`${PAGE} py-14`}>
      {!simple && (
        <p className="font-mono text-[12.5px]" aria-hidden="true">
          <span className="text-sage">guest@portfolio</span>
          <span className="text-dim">:~$ {command}</span>
        </p>
      )}
      <h2 className="mb-7 mt-1.5 text-[24px] font-bold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  )
}

// A section that is a whole Markdown file: its "# Title" is the section's.
function FileSection({ id, file, className = '' }) {
  const { lang } = useLanguage()
  const { title, blocks } = splitTitle(readContent(lang, file))
  return (
    <Section id={id} command={`cat ${file}`} title={title}>
      <Markdown blocks={blocks} className={`${TEXT} ${className}`} />
    </Section>
  )
}

export const AboutSection = () => <FileSection id="about" file="about.md" />

// The README of the repository, with a button to see it in GitHub.
export function HowItWorksSection() {
  const { t } = useLanguage()
  return (
    <>
      <FileSection
        id="how"
        file="README.md"
        className="[&>h3]:text-[19px] [&>h3]:mt-5 [&>h3:first-child]:mt-0 [&>h4]:mt-2"
      />
      <p className={`${PAGE} -mt-4 pb-14`}>
        <a className={SECONDARY} href={profile.repoUrl} target="_blank" rel="noreferrer">
          <Github size={15} /> {t.seeOnGithub}
        </a>
      </p>
    </>
  )
}

// Its subtitles are the entries, and the line under each one says where and when.
export const ExperienceSection = () => (
  <FileSection
    id="experience"
    file="experience.md"
    className="border-l border-border pl-5 [&>h3+p]:-mt-3 [&>h3+p]:text-[13px] [&>h3+p]:text-dim [&>p+h3]:mt-1 [&>ul+h3]:mt-3"
  />
)

function ProjectCard({ project, onOpenFile }) {
  const { lang } = useLanguage()
  const { simple } = useView()
  const { title, blocks } = splitTitle(readContent(lang, `projects/${project.file}`))
  const { featured } = project
  return (
    <article
      id={projectId(project)}
      className={`flex scroll-mt-14 flex-col rounded-md border border-border bg-card ${
        featured ? 'p-5 sm:col-span-2 sm:p-7' : 'p-5'
      }`}
    >
      <h3 className={`mb-2.5 font-bold ${featured ? 'text-[22px] tracking-tight text-gold' : 'text-[16px] text-ink'}`}>
        {title}
      </h3>
      <Markdown
        blocks={blocks}
        dir={['projects']}
        Heading="h4"
        onOpenFile={onOpenFile}
        // the first paragraph, the summary, stands out; tags that close a card go to its bottom
        className={`flex-1 text-[13.5px] text-ink/85 [&>ul:last-child]:mt-auto ${
          featured ? 'gap-5 [&>p:first-child]:text-[15px] [&>p:first-child]:text-ink' : ''
        }`}
      />
      {!simple && (
        <button
          type="button"
          className={`${SECONDARY} mt-5 self-start font-mono`}
          onClick={() => onOpenFile(['projects', project.file])}
        >
          <FileText size={15} /> {project.file}
        </button>
      )}
    </article>
  )
}

export function ProjectsSection({ onOpenFile }) {
  const { t } = useLanguage()
  return (
    <Section id="projects" command="ls projects" title={t.projects}>
      <div className="grid max-w-[1180px] gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.file} project={p} onOpenFile={onOpenFile} />
        ))}
      </div>
    </Section>
  )
}

// skills.json: each group of the file is a row of tags.
export function SkillsSection() {
  const { lang, t } = useLanguage()
  const skills = JSON.parse(readContent(lang, 'skills.json'))
  return (
    <Section id="skills" command="cat skills.json" title={t.skills}>
      <dl className="space-y-3.5">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="gap-4 sm:flex">
            <dt className="mb-1.5 w-[130px] shrink-0 text-[13px] text-dim sm:mb-0 sm:pt-0.5">
              {t.skillGroups[group] ?? group}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <li key={item} className={TAG}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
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
      className={`inline-flex items-center gap-1.5 rounded border border-border px-2 py-0.5 text-[12px] transition-colors hover:border-gold ${
        copied ? 'text-sage' : 'text-dim hover:text-gold'
      }`}
      onClick={copy}
    >
      <Icon size={12} /> <span aria-live="polite">{copied ? t.copied : t.copy}</span>
    </button>
  )
}

// contact.txt: the "Name:  address" lines are the list of links, and the rest is text.
export function ContactSection() {
  const { lang, t } = useLanguage()
  const lines = readContent(lang, 'contact.txt').split('\n').filter(Boolean)
  const entryOf = (line) => line.match(/^([^:]+):\s+(\S+)$/)
  return (
    <Section id="contact" command="cat contact.txt" title={t.contact}>
      {lines
        .filter((line) => !entryOf(line))
        .map((line) => (
          <p key={line} className={`mb-7 max-w-[60ch] leading-relaxed ${TEXT}`}>{line}</p>
        ))}
      <ul className="space-y-4 text-[14px]">
        {lines.filter(entryOf).map((line) => {
          const [, name, address] = entryOf(line)
          const isUrl = address.startsWith('http')
          return (
            <li key={name} className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="w-full text-[13px] text-dim sm:w-[88px]">{name}</span>
              <a
                href={isUrl ? address : `mailto:${address}`}
                target={isUrl ? '_blank' : undefined}
                rel="noreferrer"
                className={`break-all ${LINK}`}
              >
                {address.replace(/^https?:\/\/(www\.)?/, '')}
              </a>
              {!isUrl && <CopyButton text={address} />}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
