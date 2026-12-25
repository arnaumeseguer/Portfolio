// Settings of the portfolio. The texts that visitors read are in src/content.

export const profile = {
  name: 'Arnau Meseguer',

  // The PDF lives in the `public` folder; to update it, replace that file.
  // Set this to null to hide the CV button and cv.pdf.
  cvUrl: '/cv-arnau-meseguer.pdf',

  repoUrl: 'https://github.com/arnaumeseguer/Portfolio',
}

// PROJECTS, in the order they appear in Home.
//   file      its text: content/<language>/projects/<file>
//   featured  true = big card at full width
//   demo      optional address: opens inside the portfolio, as a .web file with the same name
//   wakeUrl   optional: address of a server that sleeps, called once when the site opens
export const projects = [
  {
    file: 'erstorage.md',
    featured: true,
    demo: 'https://erstorage.arnaumeseguer.com',
    wakeUrl: 'https://erstorage-api.onrender.com/actuator/health',
  },
  { file: 'gitdocs.md', featured: true, demo: 'https://gitdocs.arnaumeseguer.com' },
  { file: 'playmon.md', featured: true, demo: 'https://play-mon.vercel.app/' },
  { file: 'portfolio.md' },
  { file: 'wordpress.md' },
]
