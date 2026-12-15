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

- `src/data/profile.js`: contact, skills, experience and **projects**. The
  landing page and the file explorer both read from here.
- `src/data/landing.js`: the landing page text, in the three languages.
- `src/data/ui.js`: buttons, headings, terminal and game messages.
- `src/data/filesystem.js`: builds the virtual files from the data above.

### Add a project

Copy a block in `projects` (`src/data/profile.js`) and change it. It appears on
the landing page and as a file inside `projects/`. For a screenshot, put the
picture in `public/` and set `image: '/name.png'`.

### Show a live site

Give the project a `demo` address and it gets a `.web` file that opens the site
in a tab. The site has to allow it: if it sends an `X-Frame-Options` header or a
`frame-ancestors` rule, the browser shows an error instead.

### Update the CV

Replace `public/cv-arnau-meseguer.pdf`.

## How it works

- `src/i18n.jsx`: picks the language. First the visitor's saved choice, then
  their browser's languages, then English.
- `src/view.jsx`: the simple view, where every visit starts, and the code view.
- `src/components/LandingPage.jsx`: the Home tab.
- `src/components/sections.jsx`: the blocks it's made of (projects, about, contact...).
- `src/components/SimplePage.jsx`: a file in the simple view, drawn with those blocks.
- `src/components/TabBar.jsx`: Home, open files and the language switcher.
- `src/components/Sidebar.jsx`: the file tree.
- `src/components/BrowserPane.jsx`: the browser for `.web` files and the CV.
- `src/components/Terminal.jsx`: `ls`, `cd`, `cat`, `open`, `whoami`, `lang`, `clear`, `help`.
- `src/components/GridBackground.jsx`: the moving grid (speed and cell size at the top).
- `src/components/FloatingWindow.jsx`: the draggable windows that `cat` opens.
- `src/components/GamePane.jsx`: the invaders game (keyboard and touch).
- `src/utils/wakeServers.js`: wakes up the demos' sleeping servers (`wakeUrl` in `profile.js`).
- `src/utils/useScrollMemory.js`: each page reopens at the point where it was left.
- `src/utils/fileIcons.jsx`: maps file extensions to icons and colors.
