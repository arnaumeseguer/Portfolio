# Portfolio app

A VS Code / terminal–styled personal portfolio in English, Catalan and Spanish,
built with Vite + React + Tailwind CSS.

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
pnpm build
```

Outputs a static `dist/` folder, which is what Vercel deploys. Import the repo
in Vercel; it auto-detects Vite and needs no extra config.

## Where to change things

- `src/content/`: **the texts**, one folder per language. They're real files: the
  code view shows them as they are, and the simple view and Home show them
  converted, like an editor's Markdown preview.
- `src/data/profile.js`: your name, the CV and the list of projects.
- `src/data/landing.js`: the first screen of Home.
- `src/data/ui.js`: buttons, terminal and game messages.

### What the Markdown files can use

`# Title`, `## Subtitle`, `- list`, `> note`, `**bold**`, `[link](address)` and
`<details>` with a `<summary>` for a part that opens and closes. Besides:

- a line with only `` `code` `` pieces becomes tags
- a line with only links becomes buttons; `[Open](playmon.web)` opens that file
- a line with only `![description](/picture.png)` is a picture from `public/`

### Add a project

Write `projects/name.md` in each folder of `src/content` (without a translation,
the English one is used) and add it to `projects` in `src/data/profile.js`.

### Show a live site

Give the project a `demo` address and it gets a `.web` file that opens the site
in a tab. The site has to allow it: if it sends an `X-Frame-Options` header or a
`frame-ancestors` rule, the browser shows an error instead.

### Update the CV

Replace `public/cv-arnau-meseguer.pdf`.

## How it works

- `src/i18n.jsx`: picks the language. First the visitor's saved choice, then
  their browser's languages, then English.
- `src/theme.jsx`: light and dark. Their colors are at the top of `src/index.css`.
- `src/view.jsx`: the simple view, where every visit starts, and the code view.
- `src/components/LandingPage.jsx`: the Home tab.
- `src/components/sections.jsx`: the blocks it's made of (projects, about, contact...).
- `src/components/Markdown.jsx` and `src/utils/markdown.js`: the converter.
- `src/components/SimplePage.jsx`: a file in the simple view, drawn with those blocks.
- `src/components/TabBar.jsx`: Home, open files and the language switcher.
- `src/components/Sidebar.jsx`: the file tree.
- `src/components/BrowserPane.jsx`: the browser for `.web` files and the CV.
- `src/components/Terminal.jsx`: `ls`, `cd`, `cat`, `open`, `whoami`, `lang`, `clear`, `help`.
- `src/components/GridBackground.jsx`: the moving grid (speed and cell size at the top).
- `src/content/toggle-theme.sh`: a hidden script. In the code view, `ls` shows it and
  `./.toggle-theme.sh` changes the theme (the terminal only imitates running it).
- `src/components/FloatingWindow.jsx`: the draggable windows that `cat` opens.
- `src/components/GamePane.jsx`: the invaders game (keyboard and touch).
- `src/utils/wakeServers.js`: wakes up the demos' sleeping servers (`wakeUrl` in `profile.js`).
- `src/utils/useScrollMemory.js`: each page reopens at the point where it was left.
- `src/utils/fileIcons.jsx`: maps file extensions to icons and colors.
