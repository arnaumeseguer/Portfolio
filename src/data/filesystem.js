// VIRTUAL FILESYSTEM: what the explorer and the terminal show. The text files are the real ones
// of src/content.
// type: 'dir' (has children) or 'file' (has a content string)

import { readContent } from './content'
import { profile, projects } from './profile'
import { ui } from './ui'
import { splitTitle } from '../utils/markdown'

// erstorage.md is the text about a project; erstorage.web opens its live site in a tab.
const webFile = (p) => p.file.replace(/\.md$/, '.web')

// Id of a project's card in the Home tab.
export const projectId = (p) => `project-${p.file.replace(/\.md$/, '')}`

// Besides its text, each file says how the simple view shows it:
//   label    the name without extension, in the visitor's language
//   section  it's already in the Home tab, under this id: the menu takes the visitor there
//   view     it isn't, so this page of components/SimplePage.jsx shows it in a tab
// The simple view lists them in this order; the code view sorts them by name.
export function buildFs(lang, simple) {
  const t = ui[lang]

  // The label of a Markdown file is its "# Title", unless another one is given.
  function textFile(path, options) {
    const content = readContent(lang, path)
    return { type: 'file', content, label: splitTitle(content).title, ...options }
  }

  const projectFiles = {}
  for (const p of projects) {
    const node = textFile(`projects/${p.file}`, { section: projectId(p) })
    projectFiles[p.file] = node
    if (p.demo) {
      // kind: 'browser' makes the editor show the site itself.
      projectFiles[webFile(p)] = {
        type: 'file',
        kind: 'browser',
        label: `${node.label} (web)`,
        title: node.label,
        url: p.demo,
        note: node.content.match(/^> (.*)$/m)?.[1], // shown while it loads
      }
    }
  }

  const children = {
    projects: { type: 'dir', label: t.projects, children: projectFiles },
    'about.md': textFile('about.md', { section: 'about' }),
    'experience.md': textFile('experience.md', { section: 'experience' }),
    'skills.json': textFile('skills.json', { label: t.skills, section: 'skills' }),
    'contact.txt': textFile('contact.txt', { label: t.contact, section: 'contact' }),
  }

  if (profile.cvUrl) {
    const url = new URL(profile.cvUrl, window.location.origin).href
    children['cv.pdf'] = { type: 'file', kind: 'browser', label: 'CV', title: 'CV', url, download: true }
  }

  // kind: 'game' makes the editor render the game instead of text content.
  children['game.world'] = { type: 'file', kind: 'game', label: t.gameName }
  children['README.md'] = textFile('README.md', { label: t.howItWorks, view: 'how' })

  // Hidden files, as in Linux: only the terminal's ls shows them, and only in the code view.
  // `run` is what the terminal does with ./name (see SCRIPTS in Terminal.jsx).
  if (!simple) {
    children['.toggle-theme.sh'] = textFile('toggle-theme.sh', { hidden: true, run: 'toggleTheme' })
  }

  return { type: 'dir', children }
}
