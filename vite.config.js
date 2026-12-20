import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ui } from './src/data/ui.js'

const LANGS = Object.keys(ui)

// Fills in the {{…}} of index.html. `path` is the address of the page: '' is the home page,
// which is written in English but opens in the visitor's language (see src/i18n.jsx).
function fillPage(html, path) {
  const lang = LANGS.includes(path) ? path : 'en'
  const values = { lang, path, title: ui[lang].pageTitle, description: ui[lang].pageDescription }
  return html.replace(/{{(\w+)}}/g, (_, name) => values[name].replace(/"/g, '&quot;'))
}

// Besides index.html, the build writes en/index.html, ca/index.html and es/index.html: the same
// app, with its title and description in that language for search engines and shared links.
function languagePages() {
  return {
    name: 'language-pages',
    enforce: 'post',
    transformIndexHtml: (html, { server, originalUrl = '/' }) =>
      server ? fillPage(html, originalUrl.split(/[/?#]/)[1]) : html,
    generateBundle(_, bundle) {
      const page = bundle['index.html']
      const html = page.source
      page.source = fillPage(html, '')
      for (const lang of LANGS) {
        this.emitFile({ type: 'asset', fileName: `${lang}/index.html`, source: fillPage(html, lang) })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), languagePages()],
})
