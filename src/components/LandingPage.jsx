import { useRef } from 'react'
import { ArrowDown, ArrowUpRight, Gamepad2, Mail } from 'lucide-react'
import { landing } from '../data/landing'

// Section heading styled as a shell prompt: "~ $ whoami"
function Prompt({ command }) {
  return (
    <h2 className="mb-6 text-[13px] font-normal">
      <span className="text-sage">guest@portfolio</span>
      <span className="text-dim">:~$ </span>
      <span className="text-ink">{command}</span>
    </h2>
  )
}

function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-[720px] px-6 sm:px-10 ${className}`}>
      {children}
    </section>
  )
}

export default function LandingPage({ onOpenFile }) {
  const scrollRef = useRef(null)
  const { hero, whoami, contact } = landing

  function scrollTo(id) {
    const root = scrollRef.current
    const el = root?.querySelector(`#${id}`)
    if (el) root.scrollTo({ top: el.offsetTop - 24, behavior: 'smooth' })
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* grid stays put; content scrolls over it */}
      <div className="bg-grid" aria-hidden="true" />

      <div ref={scrollRef} className="relative h-full overflow-y-auto scroll-smooth">
        {/* ---------- HERO ---------- */}
        <Section id="hero" className="flex min-h-full flex-col justify-center py-16">
          <p className="mb-3 text-[13px] text-gold">{hero.greeting}</p>
          <h1 className="text-[clamp(32px,6vw,56px)] font-bold leading-[1.05] tracking-tight text-ink">
            {hero.name}
          </h1>
          <p className="mt-3 text-[clamp(15px,2vw,19px)] text-dim">{hero.role}</p>
          <p className="mt-6 max-w-[56ch] text-[13.5px] leading-relaxed text-ink/80">{hero.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3 text-[13px]">
            <button
              className="flex items-center gap-2 rounded border border-gold/60 bg-gold/10 px-3.5 py-2 text-gold hover:bg-gold/20"
              onClick={() => onOpenFile(['game.world'])}
            >
              <Gamepad2 size={15} /> play game.world
            </button>
            <button
              className="flex items-center gap-2 rounded border border-border bg-black/60 px-3.5 py-2 text-ink hover:border-dim"
              onClick={() => scrollTo('contact')}
            >
              <Mail size={15} /> get in touch
            </button>
          </div>

          <button
            className="mt-14 flex items-center gap-2 self-start text-[12px] text-faint hover:text-dim"
            onClick={() => scrollTo('whoami')}
          >
            <ArrowDown size={14} className="motion-safe:animate-bounce" /> scroll
          </button>
        </Section>

        {/* ---------- WHOAMI ---------- */}
        <Section id="whoami" className="py-16">
          <Prompt command="whoami" />
          <div className="space-y-4 text-[13.5px] leading-relaxed text-ink/85">
            {whoami.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            {Object.entries(whoami.stack).map(([group, items]) => (
              <div key={group} className="flex flex-wrap items-baseline gap-2 text-[12.5px]">
                <span className="w-[92px] shrink-0 text-dim">{group}</span>
                {items.map((item) => (
                  <span key={item} className="rounded border border-border bg-black/60 px-2 py-0.5 text-skyblue">
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </Section>

        {/* ---------- CONTACT ---------- */}
        <Section id="contact" className="pb-24 pt-16">
          <Prompt command="cat contact.txt" />
          <p className="mb-6 text-[13.5px] leading-relaxed text-ink/85">{contact.intro}</p>
          <ul className="space-y-2.5 text-[13px]">
            {contact.links.map((l) => (
              <li key={l.name} className="flex items-baseline gap-3">
                <span className="w-[72px] shrink-0 text-dim">{l.name}</span>
                <a
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-ink underline decoration-faint underline-offset-4 hover:text-gold hover:decoration-gold"
                >
                  {l.label}
                  {l.href.startsWith('http') && (
                    <ArrowUpRight size={13} className="text-faint group-hover:text-gold" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  )
}
