// A small Markdown reader: just what the files of src/content use. It turns the text into a
// list of blocks, and components/Markdown.jsx draws them.
//
//   # Title, ## Subtitle     - list item       > note        **bold**   `code`
//   [text](address)          ![alt](/image.png)
//   <details> + <summary>    a part that opens and closes

export function parseMarkdown(source) {
  const lines = source.split('\n')
  let i = 0

  function readBlocks(until) {
    const blocks = []
    while (i < lines.length) {
      const line = lines[i].trim()
      if (line === until) {
        i++
        break
      }
      const heading = line.match(/^(#{1,6})\s+(.*)$/)
      if (!line) {
        i++
      } else if (heading) {
        blocks.push({ type: 'heading', level: heading[1].length, text: heading[2] })
        i++
      } else if (line === '<details>') {
        i++
        const summary = lines[i]?.trim().match(/^<summary>(.*)<\/summary>$/)
        if (summary) i++
        blocks.push({ type: 'details', summary: summary?.[1] ?? '', blocks: readBlocks('</details>') })
      } else if (line.startsWith('- ')) {
        const items = []
        while (i < lines.length && lines[i].trim()) {
          const item = lines[i].trim()
          if (item.startsWith('- ')) items.push(item.slice(2))
          else items[items.length - 1] += ` ${item}` // an item that goes on in the next line
          i++
        }
        blocks.push({ type: 'list', items })
      } else {
        // A paragraph or a note: all the lines up to the next empty one
        const quote = line.startsWith('>')
        const text = []
        while (i < lines.length && lines[i].trim() && lines[i].trim() !== until) {
          text.push(lines[i].trim().replace(quote ? /^>\s?/ : /^/, ''))
          i++
        }
        blocks.push({ type: quote ? 'quote' : 'paragraph', text: text.join(' ') })
      }
    }
    return blocks
  }

  return readBlocks(null)
}

const INLINE = /`([^`]+)`|!\[([^\]]*)\]\(([^)\s]+)\)|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g

// Splits the text of a block into pieces: { type: text | code | image | link | bold, ... }
export function parseInline(text) {
  const pieces = []
  let last = 0
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) pieces.push({ type: 'text', text: text.slice(last, m.index) })
    if (m[1]) pieces.push({ type: 'code', text: m[1] })
    else if (m[3]) pieces.push({ type: 'image', text: m[2], href: m[3] })
    else if (m[5]) pieces.push({ type: 'link', text: m[4], href: m[5] })
    else pieces.push({ type: 'bold', text: m[6] })
    last = m.index + m[0].length
  }
  if (last < text.length) pieces.push({ type: 'text', text: text.slice(last) })
  return pieces
}

// Separates the "# Title" that opens a file from the rest of its blocks.
export function splitTitle(source) {
  const [first, ...rest] = parseMarkdown(source)
  return first?.type === 'heading' ? { title: first.text, blocks: rest } : { title: '', blocks: first ? [first, ...rest] : [] }
}
