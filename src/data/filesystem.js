// VIRTUAL FILESYSTEM — edit this to add your own content.
// type: 'dir' (has children) or 'file' (has content string)

export const fsRoot = {
  type: 'dir',
  children: {
    // kind: 'game' makes the editor render the game instead of text content.
    'game.world': {
      type: 'file',
      kind: 'game',
    },

    'README.md': {
      type: 'file',
      content: `Hi, I'm [Your Name] 👋

This "desktop" is my portfolio. Click around the file tree on the
left, or use the terminal below:

  ls           list what's in the current folder
  cd <name>    move into a folder
  cd ..        move up a level
  cd           jump back to the root
  cat <file>   pop a file open in its own window
  clear        clear the terminal
  help         show this list again

There's also a small 2D world in this tab — that part's still
under construction.`,
    },

    'about.md': {
      type: 'file',
      content: `# About me

I'm a developer with a Tècnic Superior en Desenvolupament
d'Aplicacions Multiplataforma (DAM) qualification, currently
building out this site as my portfolio project.

I like building things that are a little more interesting than
a static page — like this one.

> Replace this with your real bio.`,
    },

    'skills.json': {
      type: 'file',
      content: `{
  "languages": ["JavaScript", "PHP", "HTML", "CSS"],
  "frameworks": ["React", "Tailwind CSS"],
  "tools": ["Git", "VS Code", "Vercel"],
  "currently_learning": ["Whatever you put here"]
}`,
    },

    'contact.txt': {
      type: 'file',
      content: `email:    you@example.com
github:   github.com/yourhandle
linkedin: linkedin.com/in/yourhandle

> Swap in your real details.`,
    },

    'resume.pdf': {
      type: 'file',
      content: `[This is a placeholder.]

A real .pdf shouldn't be shown as text — in the finished site,
opening this should trigger a download or open the actual file
in a new tab instead of rendering content here.`,
    },

    projects: {
      type: 'dir',
      children: {
        'project-1.md': {
          type: 'file',
          content: `# This portfolio site

A personal site built to look like a code editor with a working
terminal, file explorer, and a small 2D world tucked inside.

Stack: React, Tailwind CSS, deployed on Vercel.`,
        },
        'project-2.md': {
          type: 'file',
          content: `# Freelance WordPress maintenance

First freelance job — fixing display bugs and a broken contact
form on a small business site: tracked down CSS issues breaking
the header/footer, fixed a carousel across breakpoints, and
sorted out email deliverability (SPF/MX) for the contact form.

> Replace with your own project write-up.`,
        },
        'project-3.md': {
          type: 'file',
          content: `# DAM coursework project

> A project from your studies goes here — name, stack, what it
> does, and a link if it's live somewhere.`,
        },
      },
    },
  },
}
