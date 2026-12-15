// YOUR DATA: contact, skills, experience and projects.
// The landing page AND the file explorer both read from here, so each thing is edited once.
// Text shown to visitors has three versions: { en, ca, es }. If one is missing, English is used.

export const profile = {
  name: 'Arnau Meseguer',

  // The PDF lives in the `public` folder; to update it, replace that file.
  // Set this to null to hide the CV button and cv.pdf.
  cvUrl: '/cv-arnau-meseguer.pdf',

  // href is what the link opens; label is what's shown. `copy: true` adds a copy button.
  contact: [
    { name: 'email', label: 'arnaumeseguer2005@gmail.com', href: 'mailto:arnaumeseguer2005@gmail.com', copy: true },
    { name: 'github', label: 'github.com/arnaumeseguer', href: 'https://github.com/arnaumeseguer' },
    { name: 'linkedin', label: 'linkedin.com/in/ameseguer', href: 'https://www.linkedin.com/in/ameseguer' },
  ],

  // The group names are translated in ui.js (stack).
  skills: {
    languages: ['Java', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'SQL', 'HTML', 'CSS'],
    frameworks: ['Spring Boot', 'Angular', 'React', 'Node.js', 'Express', 'Flask', 'Tailwind CSS'],
    databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
    tools: ['Git', 'Docker', 'GitHub Actions', 'Vercel', 'Linux'],
  },

  experience: [
    {
      title: {
        en: 'Full-stack developer, internship',
        ca: 'Programador full stack, pràctiques',
        es: 'Programador full stack, prácticas',
      },
      detail: {
        en: 'CISTE, Tortosa · February to July 2026 · 515 hours',
        ca: 'CISTE, Tortosa · de febrer a juliol de 2026 · 515 hores',
        es: 'CISTE, Tortosa · de febrero a julio de 2026 · 515 horas',
      },
    },
    {
      title: {
        en: 'Higher Technician in Multiplatform App Development (DAM)',
        ca: "Tècnic Superior en Desenvolupament d'Aplicacions Multiplataforma (DAM)",
        es: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      },
      detail: {
        en: 'IES de l’Ebre, Tortosa · 2026',
        ca: 'IES de l’Ebre, Tortosa · 2026',
        es: 'IES de l’Ebre, Tortosa · 2026',
      },
    },
    {
      title: { en: 'Languages', ca: 'Idiomes', es: 'Idiomas' },
      detail: {
        en: 'Catalan (native) · Spanish (advanced) · English (B2 certificate, EOI)',
        ca: 'Català (natiu) · Castellà (avançat) · Anglès (certificat B2, EOI)',
        es: 'Catalán (nativo) · Español (avanzado) · Inglés (certificado B2, EOI)',
      },
    },
  ],
}

// PROJECTS, in the order they appear. To add one, copy a block and change it.
//   file        name of its file inside projects/ in the explorer
//   featured    true = big card at full width
//   image       optional screenshot in `public`, for example '/erstorage.png'
//   flow        optional: the parts of the app, in order
//   highlights  optional list; highlightsTitle changes its heading
//   plain       optional: the same without technical words, for the simple view
//   demo        optional address: opens inside the portfolio, as a .web file
//   wakeUrl     optional: address of a server that sleeps, called once when the site opens
//   repo        optional address of the code
export const projects = [
  {
    file: 'erstorage.md',
    name: 'ERStorage',
    featured: true,
    image: null,
    summary: {
      en: 'A personal cloud file manager: folders, uploads with live progress, storage quotas and a demo you can try without an account.',
      ca: "Un gestor d'arxius personal al núvol: carpetes, pujades amb progrés en directe, quotes d'espai i una demo per a convidats sense registre.",
      es: 'Un gestor de archivos personal en la nube: carpetas, subidas con progreso en directo, cuotas de espacio y una demo para invitados sin registro.',
    },
    flow: ['Angular', 'Spring Boot', 'PostgreSQL + Cloudflare R2'],
    highlights: {
      en: [
        'Space is checked and reserved in a single database update, so parallel uploads can’t go over a quota.',
        'Files download straight from Cloudflare R2 through links that expire after 5 minutes.',
        'Integration tests run against a real PostgreSQL, automated with GitHub Actions.',
      ],
      ca: [
        "L'espai es comprova i es reserva en una sola operació a la base de dades: dos pujades alhora no poden passar de la quota.",
        'Els arxius es baixen directament de Cloudflare R2 amb enllaços que caduquen als 5 minuts.',
        "Els tests d'integració s'executen contra un PostgreSQL real, automatitzats amb GitHub Actions.",
      ],
      es: [
        'El espacio se comprueba y se reserva en una sola operación en la base de datos: dos subidas a la vez no pueden superar la cuota.',
        'Los archivos se descargan directamente de Cloudflare R2 con enlaces que caducan a los 5 minutos.',
        'Los tests de integración se ejecutan contra un PostgreSQL real, automatizados con GitHub Actions.',
      ],
    },
    plain: {
      en: [
        'Keep your files on the internet, organised in folders, and open them from any computer.',
        'Each person has their own private space, with a limit so it never fills up.',
        'You can try it without an account: you get a space of your own for one hour, and then it’s deleted.',
      ],
      ca: [
        'Guardes els teus arxius a internet, ordenats en carpetes, i els obres des de qualsevol ordinador.',
        'Cada persona té el seu espai privat, amb un límit perquè no s’ompli mai.',
        'Es pot provar sense compte: tens un espai per a tu durant una hora, i després s’esborra.',
      ],
      es: [
        'Guardas tus archivos en internet, ordenados en carpetas, y los abres desde cualquier ordenador.',
        'Cada persona tiene su espacio privado, con un límite para que nunca se llene.',
        'Se puede probar sin cuenta: tienes un espacio para ti durante una hora, y después se borra.',
      ],
    },
    stack: ['Java 25', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'Docker'],
    demo: 'https://erstorage.vercel.app',
    wakeUrl: 'https://erstorage-api.onrender.com/actuator/health',
    demoNote: {
      en: 'The server sleeps when nobody uses it, so the first visit can take a couple of minutes.',
      ca: "El servidor s'adorm quan no l'utilitza ningú: la primera visita pot tardar un parell de minuts.",
      es: 'El servidor se duerme cuando nadie lo usa: la primera visita puede tardar un par de minutos.',
    },
    repo: 'https://github.com/arnaumeseguer/ERStorage',
  },
  {
    file: 'playmon.md',
    name: 'Playmon',
    featured: true,
    image: null,
    summary: {
      en: 'A streaming platform for films and series, built by a team of three as our DAM final project.',
      ca: 'Una plataforma de pel·lícules i sèries en streaming, feta entre tres companys com a projecte final de DAM.',
      es: 'Una plataforma de películas y series en streaming, hecha entre tres compañeros como proyecto final de DAM.',
    },
    highlightsTitle: {
      en: 'My part: a bit of everything, mostly backend',
      ca: 'La meua part: una mica de tot, sobretot backend',
      es: 'Mi parte: un poco de todo, sobre todo backend',
    },
    highlights: {
      en: [
        'Database: designing and maintaining PostgreSQL, and moving the Flask API to SQLAlchemy.',
        'Third-party integrations: subscription payments simulated with Stripe’s test mode, and cloud storage for avatars.',
        'Accounts: sign-up, login with tokens and access by user role, plus the admin dashboard that uses them.',
      ],
      ca: [
        "Base de dades: disseny i manteniment de PostgreSQL, i migració de l'API en Flask a SQLAlchemy.",
        'Integracions amb tercers: pagaments de subscripcions simulats amb el mode de prova de Stripe, i emmagatzematge al núvol per als avatars.',
        "Usuaris: registre, inici de sessió amb tokens i accés segons el rol, i el panell d'administració que ho fa servir.",
      ],
      es: [
        'Base de datos: diseño y mantenimiento de PostgreSQL, y migración de la API en Flask a SQLAlchemy.',
        'Integraciones con terceros: pagos de suscripciones simulados con el modo de prueba de Stripe, y almacenamiento en la nube para los avatares.',
        'Usuarios: registro, inicio de sesión con tokens y acceso según el rol, y el panel de administración que lo usa.',
      ],
    },
    plain: {
      en: [
        'Browse a catalogue of films and series, search in it and watch videos in the browser.',
        'You can choose a subscription plan. The payment is simulated: no real money is charged.',
        'I worked on a bit of everything, mostly on what you don’t see: user accounts, stored data and the connection with the payment service.',
      ],
      ca: [
        'Mires un catàleg de pel·lícules i sèries, hi busques i veus vídeos al navegador.',
        'Pots triar un pla de subscripció. El pagament és simulat: no es cobren diners de veritat.',
        'Hi vaig fer una mica de tot, sobretot allò que no es veu: els comptes dels usuaris, les dades guardades i la connexió amb el servei de pagament.',
      ],
      es: [
        'Miras un catálogo de películas y series, buscas en él y ves vídeos en el navegador.',
        'Puedes elegir un plan de suscripción. El pago es simulado: no se cobra dinero de verdad.',
        'Hice un poco de todo, sobre todo lo que no se ve: las cuentas de los usuarios, los datos guardados y la conexión con el servicio de pago.',
      ],
    },
    flow: ['React', 'Flask', 'PostgreSQL + Stripe'],
    stack: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'Stripe', 'React'],
    demo: 'https://play-mon.vercel.app/login',
    demoNote: {
      en: 'You need to create an account to get in.',
      ca: 'Cal crear un compte per entrar-hi.',
      es: 'Hay que crear una cuenta para entrar.',
    },
    repo: 'https://github.com/arnaumeseguer/Projecte-Playmon',
  },
  {
    file: 'portfolio.md',
    name: { en: 'This portfolio', ca: 'Este portfolio', es: 'Este portfolio' },
    summary: {
      en: 'A portfolio shaped like a code editor, with a working terminal, a file explorer and a game drawn on canvas.',
      ca: "Un portfolio en forma d'editor de codi, amb una terminal que funciona, un explorador d'arxius i un joc fet amb canvas.",
      es: 'Un portfolio con forma de editor de código, con una terminal que funciona, un explorador de archivos y un juego hecho con canvas.',
    },
    stack: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    file: 'wordpress.md',
    name: { en: 'WordPress maintenance', ca: 'Manteniment WordPress', es: 'Mantenimiento WordPress' },
    summary: {
      en: 'My first freelance job: fixing the header, footer and image carousel of a small business site on every screen size, and the email delivery of its contact form.',
      ca: "La meua primera feina freelance: arreglar la capçalera, el peu i el carrusel d'imatges de la web d'un petit negoci en totes les pantalles, i l'enviament de correus del formulari de contacte.",
      es: 'Mi primer trabajo freelance: arreglar la cabecera, el pie y el carrusel de imágenes de la web de un pequeño negocio en todas las pantallas, y el envío de correos del formulario de contacto.',
    },
    stack: ['WordPress', 'PHP', 'CSS'],
  },
]
