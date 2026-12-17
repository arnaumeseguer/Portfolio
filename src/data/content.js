// The real files of src/content, as text. The ones that visitors read are in one folder per
// language; what's the same in all of them, like skills.json, is outside.
const files = import.meta.glob('../content/**/*', { query: '?raw', import: 'default', eager: true })

// If a file isn't translated, its English version is used.
export function readContent(lang, path) {
  const text = [`${lang}/${path}`, `en/${path}`, path].map((p) => files[`../content/${p}`]).find((f) => f !== undefined)
  return (text ?? '').replace(/\r\n/g, '\n').trimEnd()
}
