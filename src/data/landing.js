// LANDING PAGE CONTENT — edit the text here; the layout lives in components/LandingPage.jsx.
// Anything in [brackets] is a placeholder waiting for your real details.

export const landing = {
  hero: {
    greeting: 'hi, my name is',
    name: 'Arnau Meseguer',
    role: 'Developer · DAM graduate',
    tagline:
      'I build things that are a little more interesting than a static page — like this one, which is also a code editor, a terminal and a small game.',
  },

  whoami: {
    paragraphs: [
      "I'm a developer with a Tècnic Superior en Desenvolupament d'Aplicacions Multiplataforma (DAM) qualification, currently building out this site as my portfolio project.",
      '[Write a few lines about yourself here: what you enjoy building, what you are looking for, what you do outside of code.]',
    ],
    // shown as small chips, grouped
    stack: {
      languages: ['JavaScript', 'PHP', 'HTML', 'CSS'],
      frameworks: ['React', 'Tailwind CSS'],
      tools: ['Git', 'VS Code', 'Vercel'],
    },
  },

  contact: {
    intro: "Want to work together, or just say hi? I'll get back to you.",
    // href is what the link opens; label is what's shown
    links: [
      { name: 'email', label: 'you@example.com', href: 'mailto:you@example.com' },
      { name: 'github', label: 'github.com/yourhandle', href: 'https://github.com/yourhandle' },
      { name: 'linkedin', label: 'linkedin.com/in/yourhandle', href: 'https://linkedin.com/in/yourhandle' },
    ],
  },
}
