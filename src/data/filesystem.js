// VIRTUAL FILESYSTEM: what the explorer and the terminal show.
// Built from profile.js and landing.js, so there's nothing to keep in sync by hand.
// type: 'dir' (has children) or 'file' (has a content string)

import { landing } from './landing'
import { profile, projects } from './profile'
import { ui } from './ui'
import { pick } from '../utils/pick'

const README = {
  en: `# Welcome

This "desktop" is my portfolio. There are three ways around it:

- the Home tab has everything on one page
- the explorer on the left opens each file in a tab; the .web
  ones inside projects/ are my sites, live
- the terminal, folded at the bottom, understands ls, cd, cat
  and a few more (type help to see them all)

And if you need a break, open game.world.`,
  ca: `# Benvingut

Este "escriptori" és el meu portfolio. Hi ha tres maneres de mirar-lo:

- la pestanya Inici ho té tot en una sola pàgina
- l'explorador de l'esquerra obre cada arxiu en una pestanya;
  els .web de projects/ són les meues webs, en directe
- la terminal, plegada a baix, entén ls, cd, cat i alguna
  ordre més (escriu help per veure-les totes)

I si et cal un descans, obre game.world.`,
  es: `# Bienvenido

Este "escritorio" es mi portfolio. Hay tres formas de verlo:

- la pestaña Inicio lo tiene todo en una sola página
- el explorador de la izquierda abre cada archivo en una
  pestaña; los .web de projects/ son mis webs, en directo
- la terminal, plegada abajo, entiende ls, cd, cat y algún
  comando más (escribe help para verlos todos)

Y si necesitas un descanso, abre game.world.`,
}

const file = (content) => ({ type: 'file', content })

// erstorage.md is the text about a project; erstorage.web opens its live site in a tab.
export const webFile = (p) => p.file.replace(/\.md$/, '.web')

function projectFile(p, lang) {
  const t = ui[lang]
  const parts = [`# ${pick(p.name, lang)}`, pick(p.summary, lang)]
  if (p.flow) parts.push(p.flow.join(' → '))
  if (p.highlights) parts.push(`## ${p.highlightsTitle ? pick(p.highlightsTitle, lang) : t.highlights}\n\n${pick(p.highlights, lang).map((h) => `- ${h}`).join('\n')}`)
  parts.push(`Stack: ${p.stack.join(', ')}`)
  const links = []
  if (p.demo) links.push(`Demo: ${p.demo}`)
  if (p.repo) links.push(`${t.sourceCode}: ${p.repo}`)
  if (links.length) parts.push(links.join('\n'))
  if (p.demoNote) parts.push(`> ${pick(p.demoNote, lang)}`)
  return file(parts.join('\n\n'))
}

// Id of a project's card in the Home tab.
export const projectId = (p) => `project-${p.file.replace(/\.md$/, '')}`

// Besides its text, each file says how the simple view shows it:
//   label    the name without extension, in the visitor's language
//   section  it's already in the Home tab, under this id: the menu takes the visitor there
//   view     it isn't, so this page of components/SimplePage.jsx shows it in a tab
// The simple view lists them in this order; the code view sorts them by name.
export function buildFs(lang) {
  const t = ui[lang]
  const text = landing[lang]

  const projectFiles = {}
  for (const p of projects) {
    const name = pick(p.name, lang)
    projectFiles[p.file] = { ...projectFile(p, lang), label: name, section: projectId(p) }
    if (p.demo) {
      // kind: 'browser' makes the editor show the site itself.
      projectFiles[webFile(p)] = {
        type: 'file',
        kind: 'browser',
        label: `${name} (web)`,
        title: name,
        url: p.demo,
        note: pick(p.demoNote, lang),
      }
    }
  }

  const about = [`# ${t.about}`, ...text.about].join('\n\n')
  const experience = [
    `# ${t.experience}`,
    ...profile.experience.map((e) => `## ${pick(e.title, lang)}\n${pick(e.detail, lang)}`),
  ].join('\n\n')
  const skills = Object.entries(profile.skills)
    .map(([group, items]) => `  "${group}": [${items.map((i) => `"${i}"`).join(', ')}]`)
    .join(',\n')
  const contact = profile.contact
    .map((c) => `${`${c.name}:`.padEnd(10)}${c.href.startsWith('http') ? c.href : c.label}`)
    .join('\n')

  const children = {
    projects: { type: 'dir', label: t.projects, children: projectFiles },
    'about.md': { ...file(about), label: t.about, section: 'about' },
    'experience.md': { ...file(experience), label: t.experience, section: 'experience' },
    'skills.json': { ...file(`{\n${skills}\n}`), label: t.skills, section: 'skills' },
    'contact.txt': { ...file(contact), label: t.contact, section: 'contact' },
  }

  if (profile.cvUrl) {
    const url = new URL(profile.cvUrl, window.location.origin).href
    children['cv.pdf'] = { type: 'file', kind: 'browser', label: 'CV', title: 'CV', url, download: true }
  }

  // kind: 'game' makes the editor render the game instead of text content.
  children['game.world'] = { type: 'file', kind: 'game', label: t.gameName }
  children['README.md'] = { ...file(README[lang]), label: t.howItWorks, view: 'how' }

  return { type: 'dir', children }
}
