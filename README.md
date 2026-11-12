# Portfolio app

A VS Code / terminal–styled personal portfolio, built with Vite + React + Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Outputs a static `dist/` folder — this is what Vercel deploys. Push this
repo to GitHub and import it in Vercel; it auto-detects Vite and needs no
extra config.

## Where things live

- `src/data/filesystem.js` — the virtual file tree and its contents.
  Edit this to swap in your real About/Projects/Contact text, add new
  files or folders, etc.
- `src/components/Sidebar.jsx` — the clickable file/folder tree.
- `src/components/Terminal.jsx` — the `ls` / `cd` / `cat` / `clear` / `help`
  shell.
- `src/components/GamePane.jsx` — the placeholder 2D world. Replace the
  contents of this component when you're ready to build the real game;
  the canvas and resize handling are already wired up.
- `src/components/FloatingWindow.jsx` — the draggable popup windows that
  `cat` opens.
- `src/utils/fileIcons.jsx` — maps file extensions to icons/colors
  (from `lucide-react`). Add a `case` here for any new file type.

## Still to do

- Swap placeholder content in `filesystem.js` for your real bio, projects,
  and contact info.
- Decide how `resume.pdf` should actually behave (download vs. open in a
  new tab) instead of showing placeholder text.
- Build the real game in `GamePane.jsx`.
- Wire up the contact method you picked (Web3Forms/Formspree, or a Vercel
  serverless function) if you add a contact form beyond the file tree.
