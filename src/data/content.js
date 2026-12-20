// The real files of src/content, as text. The ones that visitors read are in one folder per
// language; what's the same in all of them, like skills.json, is outside.
const files = import.meta.glob('../content/**/*', { query: '?raw', import: 'default', eager: true })

// The README of the repository, the same one that GitHub shows. English has its own text, in
// src/content/en/README.md.
const readmes = import.meta.glob('../../README*.md', { query: '?raw', import: 'default', eager: true })
const README = { ca: '../../README.md', es: '../../README.es.md' }

// If a file isn't translated, its English version is used.
export function readContent(lang, path) {
  const text =
    path === 'README.md' && readmes[README[lang]] !== undefined
      ? readmes[README[lang]]
      : [`${lang}/${path}`, `en/${path}`, path].map((p) => files[`../content/${p}`]).find((f) => f !== undefined)
  return (text ?? '').replace(/\r\n/g, '\n').trimEnd()
}
