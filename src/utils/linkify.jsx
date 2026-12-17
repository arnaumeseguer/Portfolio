const PATTERN = /(https?:\/\/[^\s<>"()]+|[\w.+-]+@[\w-]+\.[\w.-]+\w)/g

// Turns web addresses and emails inside plain text into clickable links.
export function linkify(text) {
  return text.split(PATTERN).map((part, i) => {
    if (i % 2 === 0) return part
    const isUrl = part.startsWith('http')
    return (
      <a
        key={i}
        href={isUrl ? part : `mailto:${part}`}
        target={isUrl ? '_blank' : undefined}
        rel="noreferrer"
        className="text-skyblue underline decoration-faint underline-offset-4 hover:text-gold hover:decoration-gold"
      >
        {part}
      </a>
    )
  })
}
