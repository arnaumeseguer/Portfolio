import { ChevronRight, ExternalLink, Github, Globe } from 'lucide-react'
import { linkify } from '../utils/linkify'
import { parseInline } from '../utils/markdown'
import { LINK, PRIMARY, SECONDARY, TAG } from './styles'
import { useView } from '../view'

// Links to another file of the portfolio, like (playmon.web), open it in its tab.
const isFile = (href) => !/^([a-z]+:|\/)/i.test(href)

function Inline({ text, onOpenFile, dir }) {
  return parseInline(text).map((piece, i) => {
    if (piece.type === 'code') return <code key={i} className={TAG}>{piece.text}</code>
    if (piece.type === 'bold') return <strong key={i} className="font-semibold text-ink">{piece.text}</strong>
    if (piece.type === 'link' && isFile(piece.href)) {
      return (
        <button key={i} type="button" className={LINK} onClick={() => onOpenFile([...dir, piece.href])}>
          {piece.text}
        </button>
      )
    }
    if (piece.type === 'link') {
      return <a key={i} className={LINK} href={piece.href} target="_blank" rel="noreferrer">{piece.text}</a>
    }
    return <span key={i}>{linkify(piece.text)}</span>
  })
}

function Paragraph({ text, onOpenFile, dir }) {
  const pieces = parseInline(text).filter((p) => p.type !== 'text' || p.text.trim())
  const only = (type) => pieces.every((p) => p.type === type)

  // Paragraphs made only of `code`, links or images look like tags, buttons and pictures.
  if (only('code')) {
    return (
      <ul className="flex flex-wrap gap-1.5">
        {pieces.map((p) => (
          <li key={p.text} className={TAG}>{p.text}</li>
        ))}
      </ul>
    )
  }
  if (only('link')) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        {pieces.map((p) => {
          if (isFile(p.href)) {
            return (
              <button key={p.href} type="button" className={PRIMARY} onClick={() => onOpenFile([...dir, p.href])}>
                <Globe size={15} /> {p.text}
              </button>
            )
          }
          const Icon = p.href.includes('github.com') ? Github : ExternalLink
          return (
            <a key={p.href} className={SECONDARY} href={p.href} target="_blank" rel="noreferrer">
              <Icon size={15} /> {p.text}
            </a>
          )
        })}
      </div>
    )
  }
  if (only('image')) {
    // 16:10, like a laptop screen. The fixed shape keeps the page still while they load, so the
    // menu's jumps land where they should.
    return pieces.map((p) => (
      <img
        key={p.href}
        src={p.href}
        alt={p.text}
        loading="lazy"
        className="aspect-[16/10] w-full max-w-[860px] rounded border border-border object-cover object-top"
      />
    ))
  }
  return (
    <p className="max-w-[72ch]">
      <Inline text={text} onOpenFile={onOpenFile} dir={dir} />
    </p>
  )
}

function List({ items, ...context }) {
  return (
    <ul className="max-w-[80ch] space-y-2.5">
      {items.map((item) => (
        <li key={item.text} className="flex gap-3">
          <span className="text-dim" aria-hidden="true">•</span>
          <div className="space-y-2.5">
            <Inline text={item.text} {...context} />
            {item.items.length > 0 && <List items={item.items} {...context} />}
          </div>
        </li>
      ))}
    </ul>
  )
}

// Draws the blocks of a Markdown file (see utils/markdown.js), like an editor's preview.
//   dir         folder of the file, for its links to other files
//   Heading     tag of its subtitles: it depends on the title it's under
//   className   size and color of the text
export default function Markdown({ blocks, onOpenFile, dir = [], Heading = 'h3', className = '' }) {
  const { simple } = useView()
  const context = { onOpenFile, dir }
  return (
    <div className={`flex flex-col gap-4 leading-relaxed ${className}`}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading': {
            const Tag = block.level > 2 && Heading === 'h3' ? 'h4' : Heading
            return <Tag key={i} className="font-semibold text-ink">{block.text}</Tag>
          }
          case 'list':
            return <List key={i} items={block.items} {...context} />
          case 'quote':
            return (
              <p key={i} className="max-w-[72ch] border-l-2 border-border pl-3 text-[12.5px] text-dim">
                <Inline text={block.text} {...context} />
              </p>
            )
          case 'details':
            return (
              // Technical parts: closed in the simple view, open in the code view.
              <details key={`${i}-${simple}`} open={!simple} className="group">
                <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 text-ink hover:text-gold [&::-webkit-details-marker]:hidden">
                  <ChevronRight size={15} className="text-gold transition-transform group-open:rotate-90" />
                  {block.summary}
                </summary>
                <Markdown blocks={block.blocks} Heading={Heading} className="mt-3.5 pl-5" {...context} />
              </details>
            )
          default:
            return <Paragraph key={i} text={block.text} {...context} />
        }
      })}
    </div>
  )
}
