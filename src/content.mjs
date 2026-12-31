// Todo el texto y los datos de la web, en inglés y en español.
// Cada texto es { en, es }. Las fechas son las publicadas (CV y LinkedIn).
// Para cambiar algo de la web, casi siempre basta con tocar este fichero y
// volver a ejecutar `node build.mjs`.

export const site = {
  url: 'https://rafael-jimenez-chacon.github.io',
  name: 'Rafael Jiménez Chacón',
  linkedin: 'https://www.linkedin.com/in/rafael-jimenez-chacon/',
  scrumManager: 'https://scrummanager.com/website/c/profile/member.php?id=45153',
  youtube: 'https://www.youtube.com/@clonalternativo5004',
  mailUser: 'rafael.jimenez.chacon.k',
  mailDomain: 'gmail.com',
  // Hueco del currículum: cuando exista el PDF nuevo, ponerlo en
  // src/static/assets/cv/ y escribir aquí su ruta, p. ej. '/assets/cv/Rafael-Jimenez-Chacon-CV.pdf'
  cvPdf: null,
  photoCredit: 'Mª Teresa Ivars',
  year: 2026,
};

export const ui = {
  role: { en: 'IT Project Manager & Scrum Master · Game production background', es: 'IT Project Manager y Scrum Master · Productor de videojuegos' },
  roleShort: { en: 'IT Project Manager / Scrum Master · Producer', es: 'IT Project Manager / Scrum Master · Producer' },
  location: { en: 'Madrid, Spain · Remote', es: 'Madrid, España · En remoto' },
  menu: { en: 'Menu', es: 'Menú' },
  close: { en: 'Close', es: 'Cerrar' },
  theme: { en: 'Switch between light and dark', es: 'Cambiar entre claro y oscuro' },
  variantB: { en: 'Version B', es: 'Versión B' },
  variantSeeA: { en: 'See version A', es: 'Ver la versión A' },
  langSwitch: { en: 'Español', es: 'English' },
  langSwitchShort: { en: 'ES', es: 'EN' },
  skip: { en: 'Skip to content', es: 'Saltar al contenido' },
  contact: { en: 'Contact', es: 'Contacto' },
  contactLead: {
    en: 'If you have a project, a team or an idea that needs someone to get it over the line, write to me.',
    es: 'Si tienes un proyecto, un equipo o una idea que necesita a alguien que lo lleve hasta el final, escríbeme.',
  },
  email: { en: 'Email', es: 'Correo' },
  copy: { en: 'Copy', es: 'Copiar' },
  copied: { en: 'Copied', es: 'Copiado' },
  linkedin: { en: 'LinkedIn', es: 'LinkedIn' },
  scrum: { en: 'Scrum Manager profile', es: 'Perfil en Scrum Manager' },
  scrumNote: { en: 'Public record of my Scrum certifications', es: 'Registro público de mis certificaciones de Scrum' },
  colophon: {
    en: 'Designed and built by me, working with Claude. No templates.',
    es: 'Diseñada y construida por mí, trabajando con Claude. Sin plantillas.',
  },
  photos: { en: 'Photos', es: 'Fotos' },
  play: { en: 'Play video', es: 'Reproducir vídeo' },
  videoNote: { en: 'Plays from YouTube', es: 'Se reproduce desde YouTube' },
  view: { en: 'View', es: 'Ver' },
  verify: { en: 'Verify', es: 'Verificar' },
  now: { en: 'Now', es: 'Hoy' },
  present: { en: 'Present', es: 'Actualidad' },
  backTop: { en: 'Back to top', es: 'Volver arriba' },
  next: { en: 'Next', es: 'Siguiente' },
  notFoundTitle: { en: 'This page is not on the roadmap', es: 'Esta página no está en el plan' },
  notFoundText: { en: 'The address does not exist or has moved.', es: 'La dirección no existe o ha cambiado.' },
  notFoundBack: { en: 'Back to the start', es: 'Volver al inicio' },
  cheat: {
    en: 'Cheat enabled: +30 lives. Deadlines still apply.',
    es: 'Truco activado: +30 vidas. Las fechas de entrega siguen igual.',
  },
};

export const pages = [
  { id: 'home', n: '01', slug: { en: '', es: '' }, label: { en: 'Intro', es: 'Intro' } },
  { id: 'bio', n: '02', slug: { en: 'bio', es: 'bio' }, label: { en: 'Bio', es: 'Bio' } },
  { id: 'projects', n: '03', slug: { en: 'projects', es: 'proyectos' }, label: { en: 'Projects', es: 'Proyectos' } },
  { id: 'certificates', n: '04', slug: { en: 'certificates', es: 'certificados' }, label: { en: 'Certificates', es: 'Certificados' } },
];

/* ───────────────────────── Línea de tiempo ───────────────────────── */

export const timeline = {
  from: '2012-01',
  to: '2027-09', // un poco más allá de hoy, para que «hoy» y su etiqueta no toquen el borde
  now: '2027-01',
  lanes: [
    { id: 'motor', label: { en: 'Motor', es: 'Motor' } },
    { id: 'edu', label: { en: 'Education', es: 'Formación' } },
    { id: 'games', label: { en: 'Games', es: 'Videojuegos' } },
    { id: 'talks', label: { en: 'Speaking', es: 'Charlas' } },
    { id: 'delivery', label: { en: 'Software delivery', es: 'Software' } },
    { id: 'product', label: { en: 'Product & AI', es: 'Producto e IA' } },
  ],
  bars: [
    { id: 'zoco', lane: 'motor', from: '2012-09', to: '2014-06', ch: 'engines', label: { en: 'Vehicle electromechanics', es: 'Electromecánica' } },
    { id: 'cga', role: { en: 'Mechanic · CGA Group', es: 'Mecánico · CGA Group' }, lane: 'motor', from: '2014-09', to: '2015-08', ch: 'engines', label: { en: 'Mechanic', es: 'Mecánico' } },
    { id: 'obicex', lane: 'edu', from: '2016-09', to: '2018-06', ch: 'jump', label: { en: 'Double higher degree', es: 'Doble grado superior' } },
    { id: 'uem', lane: 'edu', from: '2018-09', to: '2021-06', ch: 'university', label: { en: 'Degree in Video Game Design', es: 'Grado en Diseño de Videojuegos' } },
    { id: 'teot', role: { en: 'Game Designer & Production Assistant', es: 'Game Designer y Production Assistant' }, lane: 'games', from: '2018-03', to: '2018-10', ch: 'studios', label: { en: 'TeoT Games', es: 'TeoT Games' } },
    { id: 'ireal', role: { en: 'Studio Assistant, internship', es: 'Studio Assistant, prácticas' }, lane: 'games', from: '2018-04', to: '2018-06', ch: 'studios', label: { en: 'i-Real Studios', es: 'i-Real Studios' } },
    { id: 'atalaya', role: { en: 'Production Assistant', es: 'Production Assistant' }, lane: 'games', from: '2021-11', to: '2022-03', ch: 'atalaya', label: { en: 'Atalaya Games', es: 'Atalaya Games' } },
    { id: 'sticky', role: { en: 'Producer & Project Manager', es: 'Producer y Project Manager' }, lane: 'games', from: '2022-09', to: '2025-08', ch: 'histera', label: { en: 'StickyLock · Histera', es: 'StickyLock · Histera' } },
    { id: 'speaking', role: { en: 'Speaker', es: 'Ponente' }, lane: 'talks', from: '2018-01', to: '2022-05', ch: 'university', label: { en: 'Talks, workshops, round tables', es: 'Charlas, talleres y mesas redondas' } },
    { id: 'raona', role: { en: 'IT Project Manager & Scrum Master', es: 'IT Project Manager y Scrum Master' }, lane: 'delivery', from: '2025-09', to: 'now', ch: 'delivery', label: { en: 'Raona · Linde', es: 'Raona · Linde' } },
    { id: 'elkio', role: { en: 'Product Owner', es: 'Product Owner' }, lane: 'product', from: '2026-11', to: 'now', ch: 'product', label: { en: 'Elkio Studio', es: 'Elkio Studio' } },
  ],
  milestones: [
    { id: 'm-activate', lane: 'edu', at: '2016-11', ch: 'jump', label: { en: 'Google Actívate', es: 'Google Actívate' } },
    { id: 'm-challenge', lane: 'edu', at: '2019-05', ch: 'university', label: { en: 'ChallengeUE', es: 'ChallengeUE' } },
    { id: 'm-kanban', lane: 'edu', at: '2023-09', ch: 'tools', label: { en: 'Kanban Essentials', es: 'Kanban Essentials' } },
    { id: 'm-sm', lane: 'edu', at: '2023-11', ch: 'tools', label: { en: 'Scrum Master', es: 'Scrum Master' } },
    { id: 'm-po', lane: 'edu', at: '2023-12', ch: 'tools', label: { en: 'Product Owner', es: 'Product Owner' } },
    { id: 'm-apm', lane: 'edu', at: '2024-10', ch: 'tools', label: { en: 'Agile Project Management', es: 'Agile Project Management' } },
    { id: 'm-cyber', lane: 'edu', at: '2024-11', ch: 'tools', label: { en: 'Cybersecurity', es: 'Ciberseguridad' } },
    { id: 'm-jornadas', lane: 'talks', at: '2025-05', ch: 'tools', label: { en: 'XVII Jornadas Audiovisuales', es: 'XVII Jornadas Audiovisuales' } },
    { id: 'm-alter', lane: 'product', at: '2026-12', ch: 'product', label: { en: 'Alter Ego', es: 'Alter Ego' } },
  ],
  places: [
    { from: '2012-01', to: '2016-08', label: { en: 'Córdoba', es: 'Córdoba' } },
    { from: '2016-09', to: '2018-08', label: { en: 'Barcelona', es: 'Barcelona' } },
    { from: '2018-09', to: '2022-08', label: { en: 'Madrid', es: 'Madrid' } },
    { from: '2022-09', to: '2025-08', label: { en: 'Mallorca', es: 'Mallorca' } },
    { from: '2025-09', to: 'now', label: { en: 'Remote', es: 'En remoto' } },
  ],
};

/* ───────────────────────── Portada ───────────────────────── */

export const home = {
  title: { en: 'Rafael Jiménez Chacón · IT Project Manager, Scrum Master & Producer', es: 'Rafael Jiménez Chacón · IT Project Manager, Scrum Master y Producer' },
  description: {
    en: 'IT Project Manager and Scrum Master with a game production background. I plan, coordinate and ship software and games, and I use AI in the day-to-day of management.',
    es: 'IT Project Manager y Scrum Master con base en producción de videojuegos. Planifico, coordino y saco adelante software y videojuegos, y uso IA en el día a día de la gestión.',
  },
  statement: {
    en: 'I get software and games shipped. I plan the work, make dependencies visible and keep decisions moving when scope or priorities change.',
    es: 'Hago que el software y los videojuegos salgan. Planifico el trabajo, saco a la luz las dependencias y mantengo las decisiones en marcha cuando cambian el alcance o las prioridades.',
  },
  facts: [
    { k: { en: 'Now', es: 'Hoy' }, v: { en: 'IT Project Manager & Scrum Master at Raona. Main client: Linde, digital products for home healthcare.', es: 'IT Project Manager y Scrum Master en Raona. Cliente principal: Linde, productos digitales de atención sanitaria a domicilio.' } },
    { k: { en: 'Also', es: 'Además' }, v: { en: 'Product Owner at Elkio Studio.', es: 'Product Owner en Elkio Studio.' } },
    { k: { en: 'Before', es: 'Antes' }, v: { en: 'Producer & Project Manager on Histera (PC, PS5, Xbox) at StickyLock.', es: 'Producer y Project Manager de Histera (PC, PS5, Xbox) en StickyLock.' } },
    { k: { en: 'Based', es: 'Base' }, v: { en: 'Madrid, Spain. Working remotely, in Spanish and English.', es: 'Madrid, España. Trabajo en remoto, en español y en inglés.' } },
  ],
  heroLinks: [
    { to: 'bio', label: { en: 'Read the story', es: 'Leer la historia' } },
    { to: 'projects', label: { en: 'See the projects', es: 'Ver los proyectos' } },
    { to: '#contact', label: { en: 'Get in touch', es: 'Hablar conmigo' } },
  ],
  photoCaption: {
    en: 'Opening the XVII Jornadas Audiovisuales. Córdoba, May 2025.',
    es: 'Abriendo las XVII Jornadas Audiovisuales. Córdoba, mayo de 2025.',
  },
  photoAlt: {
    en: 'Rafael on stage in front of a slide listing the parts of his talk: intro, experience, projects, roles and questions.',
    es: 'Rafael en el escenario delante de una diapositiva con el índice de su charla: intro, experiencia, proyectos, roles y preguntas.',
  },
  scrub: {
    hint: { en: 'Drag the handle or move over the chart. Every date shows what I was doing.', es: 'Arrastra el mando o pasa por el gráfico. Cada fecha enseña en qué andaba.' },
    aria: { en: 'Move through the years', es: 'Recorrer los años' },
    between: { en: 'Between chapters', es: 'Entre capítulos' },
    where: { en: 'Where', es: 'Dónde' },
    months: {
      en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    },
  },
  roadmap: {
    label: { en: 'The roadmap', es: 'El plan' },
    title: { en: 'Fifteen years on one chart', es: 'Quince años en un solo gráfico' },
    text: {
      en: 'I read my own career the way I read a project: lanes that run in parallel, a few milestones and a line that marks today. Every bar opens its chapter.',
      es: 'Leo mi carrera como leo un proyecto: carriles que avanzan en paralelo, unos cuantos hitos y una línea que marca el día de hoy. Cada barra abre su capítulo.',
    },
    link: { en: 'Open the full story', es: 'Abrir la historia completa' },
  },
  work: {
    label: { en: 'What I do', es: 'Lo que hago' },
    title: { en: 'Four kinds of work, one way of running them', es: 'Cuatro tipos de trabajo, una misma forma de llevarlos' },
    rows: [
      {
        name: { en: 'Delivery', es: 'Entrega' },
        text: {
          en: 'I turn priorities into sprint plans and keep scope, risk, dependencies and capacity where everyone can see them. When something changes, the people who decide know what it costs before they decide.',
          es: 'Convierto prioridades en planes de sprint y dejo a la vista el alcance, los riesgos, las dependencias y la capacidad. Cuando algo cambia, quien decide sabe lo que cuesta antes de decidir.',
        },
        tags: ['Scrum', 'Kanban', 'Azure DevOps', 'Jira'],
        proof: { to: 'projects#raona', label: { en: 'Raona · Linde', es: 'Raona · Linde' } },
      },
      {
        name: { en: 'Production', es: 'Producción' },
        text: {
          en: 'I take a game from pre-production to release with programmers, designers, artists and QA pulling the same way. Roadmaps, milestones and the conversations that keep a team together under pressure.',
          es: 'Llevo un juego de la preproducción a la publicación con programación, diseño, arte y QA tirando hacia el mismo sitio. Roadmaps, hitos y las conversaciones que mantienen unido a un equipo bajo presión.',
        },
        tags: ['Roadmaps', 'Milestones', 'Risk', 'Unity · Unreal'],
        proof: { to: 'projects#histera', label: { en: 'Histera', es: 'Histera' } },
      },
      {
        name: { en: 'Product', es: 'Producto' },
        text: {
          en: 'I own direction and scope: vision, MVP, backlog and acceptance criteria. I trained as a game designer, so I stay close to what the person on the other side of the screen will feel.',
          es: 'Llevo la dirección y el alcance: visión, MVP, backlog y criterios de aceptación. Me formé como diseñador de videojuegos, así que no pierdo de vista lo que va a sentir quien esté al otro lado de la pantalla.',
        },
        tags: ['Discovery', 'MVP', 'Backlog', 'UX'],
        proof: { to: 'projects#elkio', label: { en: 'Elkio Studio', es: 'Elkio Studio' } },
      },
      {
        name: { en: 'AI in management', es: 'IA en la gestión' },
        text: {
          en: 'I put AI on the recurring work: sprint reviews, documentation, analysis. I brief it like a team, in small batches, and I check the figures before anyone else sees them.',
          es: 'Pongo la IA en el trabajo que se repite: sprint reviews, documentación, análisis. Le doy instrucciones como a un equipo, en lotes pequeños, y compruebo las cifras antes de que las vea nadie más.',
        },
        tags: ['Claude', 'Workflows', 'Validation'],
        proof: { to: 'projects#alter-ego', label: { en: 'Alter Ego', es: 'Alter Ego' } },
      },
    ],
  },
  resume: {
    label: { en: 'Résumé', es: 'Currículum' },
    title: { en: 'The short version', es: 'La versión corta' },
    experienceTitle: { en: 'Experience', es: 'Experiencia' },
    experience: [
      { when: { en: 'Sep 2025 — Now', es: 'Sep 2025 — Hoy' }, role: { en: 'IT Project Manager / IT Scrum Master', es: 'IT Project Manager / IT Scrum Master' }, org: { en: 'Raona · Barcelona, remote', es: 'Raona · Barcelona, en remoto' }, note: { en: 'Main client: Linde, as IT Scrum Master since March 2026.', es: 'Cliente principal: Linde, como IT Scrum Master desde marzo de 2026.' } },
      { when: { en: 'Nov 2026 — Now', es: 'Nov 2026 — Hoy' }, role: { en: 'Product Owner', es: 'Product Owner' }, org: { en: 'Elkio Studio · Remote, part-time', es: 'Elkio Studio · En remoto, a tiempo parcial' } },
      { when: { en: 'Sep 2022 — Aug 2025', es: 'Sep 2022 — Ago 2025' }, role: { en: 'Producer / Project Manager', es: 'Producer / Project Manager' }, org: { en: 'StickyLock · Palma de Mallorca', es: 'StickyLock · Palma de Mallorca' }, note: { en: 'Histera, free-to-play FPS for PC, PS5 and Xbox.', es: 'Histera, FPS gratuito para PC, PS5 y Xbox.' } },
      { when: { en: 'Nov 2021 — Mar 2022', es: 'Nov 2021 — Mar 2022' }, role: { en: 'Production Assistant', es: 'Production Assistant' }, org: { en: 'Atalaya Games · Madrid', es: 'Atalaya Games · Madrid' } },
      { when: { en: 'Jan 2018 — May 2022', es: 'Ene 2018 — May 2022' }, role: { en: 'Speaker on game production and design', es: 'Ponente sobre producción y diseño de videojuegos' }, org: { en: 'Independent · Madrid', es: 'Independiente · Madrid' } },
      { when: { en: 'Mar 2018 — Oct 2018', es: 'Mar 2018 — Oct 2018' }, role: { en: 'Production Assistant & Game Designer', es: 'Production Assistant y Game Designer' }, org: { en: 'TeoT Games · Barcelona', es: 'TeoT Games · Barcelona' } },
      { when: { en: 'Apr 2018 — Jun 2018', es: 'Abr 2018 — Jun 2018' }, role: { en: 'Studio Assistant (internship)', es: 'Studio Assistant (prácticas)' }, org: { en: 'i-Real Studios · Madrid', es: 'i-Real Studios · Madrid' } },
    ],
    educationTitle: { en: 'Education', es: 'Formación' },
    education: [
      { when: '2018 — 2021', role: { en: "Bachelor's Degree in Video Game Design", es: 'Grado en Diseño de Videojuegos' }, org: { en: 'Universidad Europea de Madrid', es: 'Universidad Europea de Madrid' } },
      { when: '2016 — 2018', role: { en: 'Double higher degree: 3D Animation, Games and Interactive Environments + Virtual Worlds, Augmented Reality and Gamification', es: 'Doble grado superior: Animaciones 3D, Juegos y Entornos Interactivos + Mundos Virtuales, Realidad Aumentada y Gamificación' }, org: { en: 'Fundación Obicex · Barcelona', es: 'Fundación Obicex · Barcelona' } },
      { when: '2012 — 2014', role: { en: 'Technician in Vehicle Electromechanics', es: 'Técnico en Electromecánica de Vehículos Automóviles' }, org: { en: 'IES Zoco · Córdoba', es: 'IES Zoco · Córdoba' } },
    ],
    certsTitle: { en: 'Certifications', es: 'Certificaciones' },
    certs: {
      en: 'Scrum Master, Product Owner, Kanban Essentials and Agile Foundation (Scrum Manager). Advanced Programme in Agile Project Management. Introduction to Cybersecurity (Cisco Networking Academy).',
      es: 'Scrum Master, Product Owner, Kanban Essentials y Agile Foundation (Scrum Manager). Programa Avanzado de Agile Project Management. Introduction to Cybersecurity (Cisco Networking Academy).',
    },
    certsLink: { en: 'All certificates', es: 'Todos los certificados' },
    toolboxTitle: { en: 'Toolbox', es: 'Herramientas' },
    toolbox: [
      { k: { en: 'Method', es: 'Método' }, v: { en: 'Scrum · Kanban · Lean · Roadmaps and milestones · Risk · Capacity · KPIs and OKRs', es: 'Scrum · Kanban · Lean · Roadmaps e hitos · Riesgos · Capacidad · KPI y OKR' } },
      { k: { en: 'Tools', es: 'Programas' }, v: { en: 'Azure DevOps · Jira · Confluence · Microsoft 365 · Microsoft Project · Trello · Notion · Git', es: 'Azure DevOps · Jira · Confluence · Microsoft 365 · Microsoft Project · Trello · Notion · Git' } },
      { k: { en: 'Making', es: 'Creación' }, v: { en: 'Unity · Unreal · Game design · Prototyping · Claude', es: 'Unity · Unreal · Diseño de juego · Prototipado · Claude' } },
      { k: { en: 'Languages', es: 'Idiomas' }, v: { en: 'Spanish (native) · English (fluent)', es: 'Español (nativo) · Inglés (fluido)' } },
    ],
    pdfTitle: { en: 'PDF version', es: 'Versión en PDF' },
    pdfPending: {
      en: 'I am updating it. If you need it now, ask me and I will send you the current one.',
      es: 'La estoy actualizando. Si la necesitas ya, pídemela y te mando la vigente.',
    },
    pdfAsk: { en: 'Ask for my CV', es: 'Pedir mi CV' },
    pdfReady: { en: 'One page, ready to print or forward.', es: 'Una página, lista para imprimir o reenviar.' },
    pdfDownload: { en: 'Download CV (PDF)', es: 'Descargar CV (PDF)' },
    mailSubject: { en: 'CV request', es: 'Solicitud de CV' },
  },
};

/* ───────────────────────── Biografía ───────────────────────── */

export const bio = {
  title: { en: 'Bio · Rafael Jiménez Chacón', es: 'Bio · Rafael Jiménez Chacón' },
  description: {
    en: 'From a workshop in Córdoba to game production and software delivery: the story of Rafael Jiménez Chacón on a timeline.',
    es: 'De un taller en Córdoba a la producción de videojuegos y la entrega de software: la historia de Rafael Jiménez Chacón en una línea de tiempo.',
  },
  heading: { en: 'From engines to games to shipping software', es: 'De los motores a los videojuegos, y de ahí a entregar software' },
  lead: {
    en: 'You can take the person out of the city, but never the city out of the person. Mine is Córdoba. Everything below happened somewhere else and still leads back there.',
    es: 'Puedes sacar a la persona de la ciudad, pero nunca a la ciudad de la persona. La mía es Córdoba. Todo lo de abajo pasó en otros sitios y aun así acaba volviendo allí.',
  },
  portraitAlt: { en: 'Black and white portrait of Rafael speaking on stage.', es: 'Retrato en blanco y negro de Rafael hablando en un escenario.' },
  timelineHint: { en: 'Scroll: the playhead follows the story', es: 'Baja: el cabezal sigue la historia' },
  lessonLabel: { en: 'What it taught me', es: 'Lo que me enseñó' },
  chapters: [
    {
      id: 'roots', years: '1995 →', at: '2012-01', bars: [],
      place: { en: 'Córdoba', es: 'Córdoba' },
      title: { en: 'A controller in my hands', es: 'Con un mando en las manos' },
      body: {
        en: [
          'I grew up in the shadow of the first PlayStation, with Crash Bandicoot and Gran Turismo. Then came a Super Nintendo with Super Mario World and A Link to the Past, and a Game Boy that went everywhere with me: Tetris, Pac-Man, Pokémon.',
          'Making video games was the kind of plan a kid has when he says “astronaut”. Real, but for another life.',
        ],
        es: [
          'Crecí a la sombra de la primera PlayStation, con Crash Bandicoot y Gran Turismo. Después llegó una Super Nintendo con Super Mario World y A Link to the Past, y una Game Boy que venía conmigo a todas partes: Tetris, Pac-Man, Pokémon.',
          'Hacer videojuegos era el plan que tiene un niño cuando dice «astronauta». Real, pero para otra vida.',
        ],
      },
    },
    {
      id: 'engines', years: '2012 — 2015', at: '2015-08', bars: ['zoco', 'cga'],
      place: { en: 'Córdoba', es: 'Córdoba' },
      title: { en: 'Engines first', es: 'Primero, los motores' },
      body: {
        en: [
          'My other obsession was motor racing, so I studied vehicle electromechanics and worked as a mechanic for a while.',
          'It was not where I wanted to stay. But a workshop teaches you to diagnose before you touch anything, and to finish what you open. I still work that way.',
        ],
        es: [
          'Mi otra obsesión era el motor, así que estudié electromecánica de vehículos y trabajé un tiempo de mecánico.',
          'No era donde quería quedarme. Pero un taller te enseña a diagnosticar antes de tocar nada y a terminar lo que abres. Sigo trabajando así.',
        ],
      },
      lesson: { en: 'Discipline and problem solving.', es: 'Disciplina y resolución de problemas.' },
    },
    {
      id: 'jump', years: '2016 — 2018', at: '2018-02', bars: ['obicex', 'm-activate'],
      place: { en: 'Barcelona', es: 'Barcelona' },
      title: { en: 'The jump', es: 'El salto' },
      body: {
        en: [
          'The itch never went away. At twenty I left for Barcelona and enrolled in a double higher degree: 3D animation, games and interactive environments on one side; virtual worlds, augmented reality and gamification on the other.',
          'Unity, 3D modelling, scripting. I tried every seat at the table, from design to programming, to find out where I fitted. It turned out to be the place where all of them meet: production.',
        ],
        es: [
          'El gusanillo no se fue nunca. Con veinte años me marché a Barcelona y me matriculé en un doble grado superior: animaciones 3D, juegos y entornos interactivos por un lado; mundos virtuales, realidad aumentada y gamificación por el otro.',
          'Unity, modelado 3D, scripting. Probé todas las sillas de la mesa, del diseño a la programación, para saber dónde encajaba. Resultó ser el sitio donde se juntan todas: la producción.',
        ],
      },
    },
    {
      id: 'studios', years: '2018', at: '2018-10', bars: ['ireal', 'teot'],
      place: { en: 'Madrid · Barcelona', es: 'Madrid · Barcelona' },
      title: { en: 'First studios', es: 'Los primeros estudios' },
      body: {
        en: [
          'My internship was at i-Real Studios, an animation studio in Madrid, coordinating deliveries on a 3D animated short and on commercials.',
          'In parallel I joined the founding of TeoT Games in Barcelona. For The Evolution of Time, a real-time strategy game about raising a tribe through the ages, I helped find the core team, wrote the base design document and planned pre-production. I left to keep studying. The project went on and later became Ancient Cities.',
        ],
        es: [
          'Hice las prácticas en i-Real Studios, un estudio de animación de Madrid, coordinando entregas de un corto animado en 3D y de anuncios.',
          'A la vez entré en el arranque de TeoT Games, en Barcelona. Para The Evolution of Time, un juego de estrategia en tiempo real sobre levantar una tribu a lo largo de las épocas, ayudé a buscar el equipo inicial, escribí el documento base de diseño y planifiqué la preproducción. Lo dejé para seguir formándome. El proyecto continuó y acabó siendo Ancient Cities.',
        ],
      },
      lesson: { en: 'Starting in a small team forces you to understand everything.', es: 'Empezar en un equipo pequeño te obliga a entenderlo todo.' },
    },
    {
      id: 'university', years: '2018 — 2022', at: '2021-06', bars: ['uem', 'speaking', 'm-challenge'],
      place: { en: 'Madrid', es: 'Madrid' },
      title: { en: 'A degree and a microphone', es: 'Un grado y un micrófono' },
      photo: 'talk-degree',
      photoAlt: { en: 'Rafael pointing at a slide that shows his degree in video game design.', es: 'Rafael señalando una diapositiva con su grado en diseño de videojuegos.' },
      body: {
        en: [
          'I wanted the specific knowledge, so I went to the Universidad Europea de Madrid for a degree in Video Game Design: design, narrative, production and user experience.',
          'Arriving with studio experience meant I could do more than attend. I joined ChallengeUE, the university’s programme on leadership, public speaking and debate, and I started giving talks, workshops and round tables at events and schools, explaining what a producer actually does and how games get made in Spain.',
        ],
        es: [
          'Quería el conocimiento específico, así que entré en la Universidad Europea de Madrid para hacer el Grado en Diseño de Videojuegos: diseño, narrativa, producción y experiencia de usuario.',
          'Llegar con experiencia de estudio me permitió hacer algo más que ir a clase. Entré en ChallengeUE, el programa de la universidad sobre liderazgo, oratoria y debate, y empecé a dar charlas, talleres y mesas redondas en eventos y centros, explicando qué hace de verdad un productor y cómo se hacen videojuegos en España.',
        ],
      },
    },
    {
      id: 'atalaya', years: '2021 — 2022', at: '2022-03', bars: ['atalaya'],
      place: { en: 'Madrid', es: 'Madrid' },
      title: { en: 'Atalaya Games', es: 'Atalaya Games' },
      body: {
        en: [
          'With former colleagues and classmates I put together a team of our own: Atalaya Games, an indie studio building a mythology card game for PC and mobile. I ran production: user stories, task flow, and keeping every department talking to the others.',
        ],
        es: [
          'Con antiguos compañeros de trabajo y de clase monté un equipo propio: Atalaya Games, un estudio indie con un juego de cartas de mitología para PC y móvil. Llevé la producción: historias de usuario, flujo de tareas y que cada departamento hablara con los demás.',
        ],
      },
      lesson: { en: 'Production is constant communication and empathy with every role.', es: 'La producción es comunicación constante y empatía con cada rol.' },
    },
    {
      id: 'histera', years: '2022 — 2025', at: '2025-08', bars: ['sticky'],
      place: { en: 'Palma de Mallorca', es: 'Palma de Mallorca' },
      title: { en: 'Histera', es: 'Histera' },
      body: {
        en: [
          'StickyLock hired me as Producer and Project Manager for Histera, a free-to-play multiplayer shooter for PC, PS5 and Xbox in which the map changes in the middle of the match.',
          'I led the Mallorca studio, 25 people inside a project of around 70 split between the Netherlands and Spain, through the whole cycle: planning, milestones, quality and the daily work of keeping two countries and four disciplines aligned. The game reached Early Access. The studio closed afterwards.',
        ],
        es: [
          'StickyLock me contrató como Producer y Project Manager de Histera, un shooter multijugador gratuito para PC, PS5 y Xbox en el que el mapa cambia en mitad de la partida.',
          'Dirigí el estudio de Mallorca, 25 personas dentro de un proyecto de unas 70 repartidas entre Países Bajos y España, durante todo el ciclo: planificación, hitos, calidad y el trabajo diario de mantener alineados dos países y cuatro disciplinas. El juego llegó a Early Access. El estudio cerró después.',
        ],
      },
      lesson: { en: 'The key is not only planning well. It is holding people up under pressure.', es: 'La clave no es solo planificar bien, sino sostener a las personas bajo presión.' },
      more: { to: 'projects#histera', label: { en: 'The project in detail', es: 'El proyecto en detalle' } },
    },
    {
      id: 'tools', years: '2023 — 2025', at: '2025-05', bars: ['m-kanban', 'm-sm', 'm-po', 'm-apm', 'm-cyber', 'm-jornadas'],
      place: { en: 'Mallorca · Córdoba', es: 'Mallorca · Córdoba' },
      title: { en: 'Sharpening the tools', es: 'Afilando las herramientas' },
      photo: 'talk-stage-bw',
      photoAlt: { en: 'Wide shot of the theatre: Rafael alone on stage next to the screen.', es: 'Plano general del teatro: Rafael solo en el escenario junto a la pantalla.' },
      body: {
        en: [
          'While producing, I put names and structure to what I was already doing: Scrum Master, Product Owner and Kanban with Scrum Manager, then an advanced programme in Agile project management and a first step into cybersecurity with Cisco Networking Academy.',
          'In May 2025 I went back to Córdoba to open the XVII Jornadas Audiovisuales at IES Ángel de Saavedra. I told the students the truth: I did not start out knowing any of this. I was sitting where they were, wondering whether making games was madness or a possible dream.',
        ],
        es: [
          'Mientras producía, le puse nombre y estructura a lo que ya hacía: Scrum Master, Product Owner y Kanban con Scrum Manager, después un programa avanzado de Agile Project Management y un primer paso en ciberseguridad con Cisco Networking Academy.',
          'En mayo de 2025 volví a Córdoba para abrir las XVII Jornadas Audiovisuales del IES Ángel de Saavedra. A los alumnos les conté la verdad: no empecé sabiendo todo esto. Estaba sentado donde estaban ellos, preguntándome si hacer videojuegos era una locura o un sueño posible.',
        ],
      },
      more: { to: 'certificates', label: { en: 'See the certificates', es: 'Ver los certificados' } },
    },
    {
      id: 'delivery', years: '2025 →', at: '2026-10', bars: ['raona'],
      place: { en: 'Remote', es: 'En remoto' },
      title: { en: 'From games to software delivery', es: 'De los videojuegos a la entrega de software' },
      body: {
        en: [
          'At Raona I work as IT Project Manager and Scrum Master across client projects. My main assignment is Linde: an international team that builds and maintains digital products for home healthcare, from web and mobile apps to CRM and logistics tools.',
          'Game production shaped how I run software. A studio teaches you what to do when teams with different priorities have to agree on what gets delivered, and when.',
        ],
        es: [
          'En Raona trabajo como IT Project Manager y Scrum Master en proyectos de cliente. Mi asignación principal es Linde: un equipo internacional que construye y mantiene productos digitales de atención sanitaria a domicilio, desde aplicaciones web y móviles hasta CRM y herramientas de logística.',
          'La producción de videojuegos marcó mi forma de llevar el software. Un estudio te enseña qué hacer cuando equipos con prioridades distintas tienen que ponerse de acuerdo en qué se entrega y cuándo.',
        ],
      },
      more: { to: 'projects#raona', label: { en: 'How I work there', es: 'Cómo trabajo allí' } },
    },
    {
      id: 'product', years: '2026 →', at: '2027-01', bars: ['elkio', 'm-alter'],
      place: { en: 'Remote', es: 'En remoto' },
      title: { en: 'Product, and AI as part of the job', es: 'Producto, y la IA como parte del oficio' },
      body: {
        en: [
          'Since November 2026 I am also Product Owner at Elkio Studio, where I own the direction and design decisions of its first product.',
          'And I work with AI every day. At Raona I built a workflow that prepares sprint reviews from work-item data, and I validate every figure before sharing it. At home I built Alter Ego, a personal system of nineteen skills that runs on Claude. I treat AI the way I would treat a new team: clear rules, small batches, and review before anything ships.',
          'Where this is heading: more ownership. Product, programme and production, with management and design in the same pair of hands.',
        ],
        es: [
          'Desde noviembre de 2026 soy además Product Owner en Elkio Studio, donde llevo la dirección y las decisiones de diseño de su primer producto.',
          'Y trabajo con IA todos los días. En Raona monté un flujo que prepara las sprint reviews a partir de los datos de los work items, y valido cada cifra antes de compartirla. En casa construí Alter Ego, un sistema personal de diecinueve skills que funciona sobre Claude. Trato a la IA como trataría a un equipo nuevo: reglas claras, lotes pequeños y revisión antes de que nada salga.',
          'Hacia dónde va esto: más responsabilidad. Producto, programa y producción, con la gestión y el diseño en las mismas manos.',
        ],
      },
      more: { to: 'projects#alter-ego', label: { en: 'Alter Ego, explained', es: 'Alter Ego, explicado' } },
    },
  ],
  off: {
    label: { en: 'Off the clock', es: 'Fuera de horario' },
    title: { en: 'The rest of the person', es: 'El resto de la persona' },
    items: [
      { k: { en: 'Motorsport', es: 'Motor' }, v: { en: 'I still read a race like a production plan: strategy, pit windows, risk.', es: 'Sigo leyendo una carrera como un plan de producción: estrategia, ventanas de parada, riesgo.' } },
      { k: { en: 'Games', es: 'Videojuegos' }, v: { en: 'I never stopped playing. It is research, or so I tell myself.', es: 'Nunca dejé de jugar. Es investigación, o eso me digo.' } },
      { k: { en: 'Screen', es: 'Pantalla' }, v: { en: 'Film and anime, in that order depending on the week.', es: 'Cine y anime, en ese orden según la semana.' } },
      { k: { en: 'Reading', es: 'Lecturas' }, v: { en: 'Psychology, philosophy, science and history. How people work is the best manual for managing them.', es: 'Psicología, filosofía, ciencia e historia. Cómo funciona la gente es el mejor manual para gestionarla.' } },
    ],
  },
};

/* ───────────────────────── Proyectos ───────────────────────── */

export const projects = {
  title: { en: 'Projects · Rafael Jiménez Chacón', es: 'Proyectos · Rafael Jiménez Chacón' },
  description: {
    en: 'Histera, The Evolution of Time, software delivery at Raona for Linde, Elkio Studio, Alter Ego, early prototypes and talks.',
    es: 'Histera, The Evolution of Time, entrega de software en Raona para Linde, Elkio Studio, Alter Ego, prototipos y charlas.',
  },
  heading: { en: 'Projects', es: 'Proyectos' },
  lead: {
    en: 'Games that reached players, software that reaches patients, a product in the making, and a system I built for myself. In order of scale, not of date.',
    es: 'Juegos que llegaron a jugadores, software que llega a pacientes, un producto en marcha y un sistema que me construí yo. Ordenados por tamaño, no por fecha.',
  },
  didLabel: { en: 'What I did', es: 'Lo que hice' },
  doLabel: { en: 'What I do', es: 'Lo que hago' },
  lessonLabel: { en: 'What it taught me', es: 'Lo que me enseñó' },
  factLabels: {
    role: { en: 'Role', es: 'Rol' }, studio: { en: 'Studio', es: 'Estudio' }, company: { en: 'Company', es: 'Empresa' },
    period: { en: 'Period', es: 'Periodo' }, genre: { en: 'Genre', es: 'Género' }, platforms: { en: 'Platforms', es: 'Plataformas' },
    team: { en: 'Team', es: 'Equipo' }, tools: { en: 'Tools', es: 'Herramientas' }, client: { en: 'Client', es: 'Cliente' },
    domain: { en: 'Domain', es: 'Ámbito' }, product: { en: 'Product', es: 'Producto' }, scale: { en: 'Scale', es: 'Tamaño' },
    stack: { en: 'Built on', es: 'Hecho sobre' }, since: { en: 'Since', es: 'Desde' }, link: { en: 'Link', es: 'Enlace' },
  },
  list: [
    {
      id: 'histera', kind: { en: 'Game', es: 'Videojuego' }, name: 'Histera', years: '2022 — 2025',
      role: { en: 'Producer & Project Manager', es: 'Producer y Project Manager' },
      video: { id: 'FixtZEOz024', title: { en: 'Histera, official announcement trailer', es: 'Histera, tráiler oficial de anuncio' } },
      summary: {
        en: 'A free-to-play multiplayer shooter where the arena does not stay still. In the middle of a match, pieces of other maps and other eras fuse into the one you are playing, so no two rounds are fought on the same ground.',
        es: 'Un shooter multijugador gratuito en el que el escenario no se está quieto. En mitad de la partida, trozos de otros mapas y de otras épocas se funden con el que estás jugando, así que no hay dos rondas en el mismo terreno.',
      },
      facts: [
        ['role', { en: 'Producer & Project Manager', es: 'Producer y Project Manager' }],
        ['studio', { en: 'StickyLock · Palma de Mallorca and Etten-Leur (NL)', es: 'StickyLock · Palma de Mallorca y Etten-Leur (Países Bajos)' }],
        ['period', { en: 'Sep 2022 — Aug 2025', es: 'Sep 2022 — Ago 2025' }],
        ['platforms', { en: 'PC · PS5 · Xbox', es: 'PC · PS5 · Xbox' }],
        ['team', { en: '25 people in Mallorca, around 70 on the project', es: '25 personas en Mallorca, unas 70 en el proyecto' }],
        ['tools', { en: 'Jira · Confluence · Microsoft Project · Trello · Slack', es: 'Jira · Confluence · Microsoft Project · Trello · Slack' }],
      ],
      links: [{ href: 'https://store.steampowered.com/app/1674590/Histera/', label: { en: 'Histera on Steam', es: 'Histera en Steam' } }],
      listLabel: 'did',
      bullets: {
        en: [
          'Led the Mallorca studio, with programmers, designers, artists and QA, through the full development cycle.',
          'Broke features down with each discipline, flagged technical dependencies and worked out what a design change would do to scope and milestones before it was approved.',
          'Owned roadmaps, milestones and risk. More than 20 features delivered across milestones, on schedule.',
          'Kept two offices in step: planning with the Dutch team, a monthly progress report and regular meetings with stakeholders.',
          'Built the production system the studio ran on: Jira workflows, time tracking, estimates per department and post-mortems.',
          'Interviewed, onboarded and held one-to-ones with the team.',
        ],
        es: [
          'Dirigí el estudio de Mallorca, con programación, diseño, arte y QA, durante todo el ciclo de desarrollo.',
          'Desglosé cada funcionalidad con su disciplina, señalé las dependencias técnicas y calculé qué le haría un cambio de diseño al alcance y a los hitos antes de aprobarlo.',
          'Llevé roadmaps, hitos y riesgos. Más de 20 funcionalidades entregadas a lo largo de los hitos, en plazo.',
          'Mantuve acompasadas dos oficinas: planificación con el equipo neerlandés, un informe mensual de avance y reuniones periódicas con stakeholders.',
          'Monté el sistema de producción con el que funcionaba el estudio: flujos de Jira, control de tiempos, estimaciones por departamento y post mortem.',
          'Entrevisté, incorporé y llevé los one-to-one del equipo.',
        ],
      },
      lesson: { en: 'The key is not only planning well. It is holding people up under pressure.', es: 'La clave no es solo planificar bien, sino sostener a las personas bajo presión.' },
    },
    {
      id: 'teot', kind: { en: 'Game', es: 'Videojuego' }, name: 'The Evolution of Time', years: '2018',
      role: { en: 'Game Designer & Production Assistant', es: 'Game Designer y Production Assistant' },
      video: { id: '0L5vFNC0l8M', title: { en: 'Ancient Cities, official release trailer (Uncasual Games)', es: 'Ancient Cities, tráiler oficial de lanzamiento (Uncasual Games)' } },
      summary: {
        en: 'A real-time strategy game set in ancient times: you raise a tribe from its first huts and lead it through the ages. In the spirit of Age of Empires, with planning and resources at the centre.',
        es: 'Un juego de estrategia en tiempo real ambientado en la antigüedad: levantas una tribu desde sus primeras chozas y la guías a través de las épocas. En la línea de Age of Empires, con la planificación y los recursos en el centro.',
      },
      facts: [
        ['role', { en: 'Game Designer & Production Assistant', es: 'Game Designer y Production Assistant' }],
        ['studio', { en: 'TeoT Games · Barcelona', es: 'TeoT Games · Barcelona' }],
        ['period', { en: 'Mar 2018 — Oct 2018', es: 'Mar 2018 — Oct 2018' }],
        ['genre', { en: 'Real-time strategy · PC', es: 'Estrategia en tiempo real · PC' }],
        ['tools', { en: 'Unity · Jira · Trello · Gantt', es: 'Unity · Jira · Trello · Gantt' }],
      ],
      links: [{ href: 'https://store.steampowered.com/app/667610/Ancient_Cities/', label: { en: 'Ancient Cities on Steam', es: 'Ancient Cities en Steam' } }],
      listLabel: 'did',
      bullets: {
        en: [
          'Helped find and assemble the core team in the founding stage.',
          'Wrote the base game design document and set the pillars the rest of the design would stand on.',
          'Planned pre-production with the producer: schedule, task tracking and milestones.',
          'Prototyped features in Unity to test ideas before committing the team to them.',
        ],
        es: [
          'Ayudé a buscar y reunir el equipo inicial en la etapa fundacional.',
          'Escribí el documento base de diseño y fijé los pilares sobre los que se apoyaría el resto.',
          'Planifiqué la preproducción con el productor: calendario, seguimiento de tareas e hitos.',
          'Prototipé funcionalidades en Unity para probar ideas antes de comprometer al equipo con ellas.',
        ],
      },
      note: {
        en: 'I left the project to continue my studies. It carried on, found its funding through crowdfunding and was later released as Ancient Cities. The trailer above is that game.',
        es: 'Dejé el proyecto para seguir estudiando. Continuó, consiguió financiación por micromecenazgo y se publicó más adelante como Ancient Cities. El tráiler de arriba es de ese juego.',
      },
      lesson: { en: 'Starting in a small team forces you to understand everything.', es: 'Empezar en un equipo pequeño te obliga a entenderlo todo.' },
    },
    {
      id: 'raona', kind: { en: 'Software delivery', es: 'Entrega de software' }, name: 'Raona · Linde', years: { en: '2025 — Now', es: '2025 — Hoy' },
      role: { en: 'IT Project Manager / IT Scrum Master', es: 'IT Project Manager / IT Scrum Master' },
      diagram: 'sprint',
      summary: {
        en: 'Raona is a technology consultancy in Barcelona. I coordinate IT projects for its clients, and most of my time goes to Linde: an international team that delivers and maintains digital products for home healthcare, including web and mobile applications, CRM and logistics tools.',
        es: 'Raona es una consultora tecnológica de Barcelona. Coordino proyectos de IT para sus clientes, y la mayor parte de mi tiempo va a Linde: un equipo internacional que entrega y mantiene productos digitales de atención sanitaria a domicilio, con aplicaciones web y móviles, CRM y herramientas de logística.',
      },
      facts: [
        ['role', { en: 'IT Project Manager / IT Scrum Master', es: 'IT Project Manager / IT Scrum Master' }],
        ['company', { en: 'Raona · Barcelona, remote', es: 'Raona · Barcelona, en remoto' }],
        ['client', { en: 'Linde, since March 2026', es: 'Linde, desde marzo de 2026' }],
        ['period', { en: 'Sep 2025 — Now', es: 'Sep 2025 — Hoy' }],
        ['tools', { en: 'Azure DevOps · Microsoft 365', es: 'Azure DevOps · Microsoft 365' }],
      ],
      listLabel: 'do',
      bullets: {
        en: [
          'Facilitate sprint planning, backlog refinement and sprint reviews, and agree with Product Owners and engineers what has to be ready before work enters a sprint.',
          'Sit in technical refinement with architects and developers to pin down API integration requirements, dependencies across systems and what must be validated before a release.',
          'Represent the team in Scrum of Scrums: coordinate dependencies with other teams, escalate blockers and help decide what to replan when urgent work arrives.',
          'Maintain the Azure DevOps queries and reports for sprint progress and bug triage, and use that data to explain what was delivered and where unplanned work ate capacity.',
          'Make trade-offs visible when scope or priorities change, so stakeholders can decide what to move, adjust or escalate.',
        ],
        es: [
          'Facilito la planificación de sprint, el refinamiento del backlog y las sprint reviews, y acuerdo con Product Owners e ingeniería qué tiene que estar listo antes de que algo entre en un sprint.',
          'Participo en el refinamiento técnico con arquitectura y desarrollo para concretar requisitos de integración de API, dependencias entre sistemas y qué hay que validar antes de publicar.',
          'Represento al equipo en el Scrum of Scrums: coordino dependencias con otros equipos, escalo bloqueos y ayudo a decidir qué se replanifica cuando entra trabajo urgente.',
          'Mantengo las consultas e informes de Azure DevOps para el avance del sprint y el triaje de errores, y uso esos datos para explicar qué se entregó y dónde el trabajo no planificado se comió la capacidad.',
          'Dejo a la vista lo que se gana y lo que se pierde cuando cambian el alcance o las prioridades, para que los stakeholders decidan qué mover, ajustar o escalar.',
        ],
      },
      diagramCaption: {
        en: 'The sprint review workflow I built. AI drafts from the work-item data. Nothing leaves without my check.',
        es: 'El flujo de sprint review que monté. La IA redacta a partir de los datos de los work items. Nada sale sin que yo lo revise.',
      },
    },
    {
      id: 'alter-ego', kind: { en: 'AI system', es: 'Sistema de IA' }, name: 'Alter Ego', years: { en: '2026 — Now', es: '2026 — Hoy' },
      role: { en: 'Owner, designer and operator', es: 'Dueño, diseñador y operador' },
      diagram: 'alter',
      summary: {
        en: 'A personal operating system that runs on Claude. Nineteen skills cover the parts of my life I want organised, from training and nutrition to calendar, tasks, finances, paperwork and career. I talk to it; it knows where everything lives.',
        es: 'Un sistema operativo personal que funciona sobre Claude. Diecinueve skills cubren las partes de mi vida que quiero ordenadas, del entrenamiento y la nutrición al calendario, las tareas, las finanzas, los trámites y la carrera. Yo le hablo; él sabe dónde está cada cosa.',
      },
      facts: [
        ['role', { en: 'Owner, designer and operator', es: 'Dueño, diseñador y operador' }],
        ['scale', { en: '19 skills · 1,000+ commits · dashboards · an Android app with widgets', es: '19 skills · más de 1.000 commits · paneles · una app Android con widgets' }],
        ['stack', { en: 'Claude · a private GitHub repository · plain Markdown and CSV', es: 'Claude · un repositorio privado de GitHub · Markdown y CSV sin más' }],
        ['since', { en: 'December 2026', es: 'Diciembre de 2026' }],
      ],
      listLabel: 'did',
      bullets: {
        en: [
          'Designed it as a product: each skill is a short note, and its instructions and data live in one repository, so every conversation starts from the same source of truth.',
          'One fact, one place. Dashboards and the phone app only display; the repository is the brain.',
          'Run it like a project: written conventions, a backlog, numbered work sessions, audits, and a design guide that grows with every correction I make.',
          'Set the safety rules: what the AI may do alone, what needs my yes, and what it must never touch.',
        ],
        es: [
          'Lo diseñé como un producto: cada skill es una nota corta, y sus instrucciones y sus datos viven en un solo repositorio, así que cada conversación parte de la misma fuente de verdad.',
          'Un dato, un sitio. Los paneles y la app del móvil solo enseñan; el repositorio es el cerebro.',
          'Lo llevo como un proyecto: convenciones escritas, un backlog, sesiones de trabajo numeradas, auditorías y una guía de diseño que crece con cada corrección que hago.',
          'Fijé las reglas de seguridad: qué puede hacer la IA sola, qué necesita mi sí y qué no debe tocar nunca.',
        ],
      },
      note: {
        en: 'It is private by design, so there are no screenshots here. What it shows is how I work with AI: I scope it, give it rules, review what comes back and keep the whole thing maintainable.',
        es: 'Es privado por diseño, así que aquí no hay capturas. Lo que enseña es cómo trabajo con IA: le marco el alcance, le doy reglas, reviso lo que devuelve y mantengo el conjunto sostenible.',
      },
      diagramCaption: {
        en: 'How Alter Ego is put together.',
        es: 'Cómo está montado Alter Ego.',
      },
    },
    {
      id: 'elkio', kind: { en: 'Product', es: 'Producto' }, name: 'Elkio Studio', years: { en: '2026 — Now', es: '2026 — Hoy' },
      role: { en: 'Product Owner', es: 'Product Owner' },
      summary: {
        en: 'A small studio building digital products. I own product direction and design decisions, starting with its first product, UsTwo.',
        es: 'Un estudio pequeño que construye productos digitales. Llevo la dirección de producto y las decisiones de diseño, empezando por su primer producto, UsTwo.',
      },
      facts: [
        ['role', { en: 'Product Owner, part-time', es: 'Product Owner, a tiempo parcial' }],
        ['product', { en: 'UsTwo', es: 'UsTwo' }],
        ['period', { en: 'Nov 2026 — Now', es: 'Nov 2026 — Hoy' }],
      ],
      listLabel: 'do',
      bullets: {
        en: [
          'Define the product vision, the MVP scope and the priorities, and turn ideas and user needs into requirements, user stories and acceptance criteria.',
          'Shape user journeys, interaction flows and visual direction, balancing usability, personality and what is technically feasible.',
          'Manage the backlog and decide scope and sequencing with development.',
          'Review prototypes and working features against the intended experience.',
        ],
        es: [
          'Defino la visión de producto, el alcance del MVP y las prioridades, y convierto ideas y necesidades de usuario en requisitos, historias de usuario y criterios de aceptación.',
          'Doy forma a los recorridos de usuario, los flujos de interacción y la dirección visual, equilibrando usabilidad, personalidad y viabilidad técnica.',
          'Gestiono el backlog y decido alcance y orden con desarrollo.',
          'Reviso prototipos y funcionalidades terminadas contra la experiencia que buscábamos.',
        ],
      },
    },
    {
      id: 'atalaya', kind: { en: 'Game', es: 'Videojuego' }, name: 'Atalaya Games', years: '2021 — 2022',
      role: { en: 'Production Assistant', es: 'Production Assistant' },
      summary: {
        en: 'An indie team I formed with former colleagues and university classmates to build a mythology-themed multiplayer card game for PC and mobile.',
        es: 'Un equipo indie que formé con antiguos compañeros de trabajo y de universidad para hacer un juego de cartas multijugador de mitología para PC y móvil.',
      },
      facts: [
        ['role', { en: 'Production Assistant', es: 'Production Assistant' }],
        ['studio', { en: 'Atalaya Games · Madrid', es: 'Atalaya Games · Madrid' }],
        ['period', { en: 'Nov 2021 — Mar 2022', es: 'Nov 2021 — Mar 2022' }],
        ['tools', { en: 'Jira · Trello', es: 'Jira · Trello' }],
      ],
      listLabel: 'did',
      bullets: {
        en: [
          'Coordinated the departments and tracked the work day by day.',
          'Wrote user stories so design, art and programming were reading the same thing.',
          'Reported progress to stakeholders and kept the task flow clean.',
        ],
        es: [
          'Coordiné los departamentos y llevé el seguimiento diario del trabajo.',
          'Escribí historias de usuario para que diseño, arte y programación leyeran lo mismo.',
          'Informé del avance a los stakeholders y mantuve limpio el flujo de tareas.',
        ],
      },
      lesson: { en: 'Production is constant communication and empathy with every role.', es: 'La producción es comunicación constante y empatía con cada rol.' },
    },
  ],
  early: {
    id: 'early', kind: { en: 'Prototypes', es: 'Prototipos' }, name: { en: 'Early work and prototypes', es: 'Primeros trabajos y prototipos' }, years: '2016 — 2022',
    role: { en: 'Design, programming, production', es: 'Diseño, programación, producción' },
    summary: {
      en: 'Before I produced games I made them: class projects, game jams and personal challenges across action, adventure, platformers, multiplayer, horror, puzzles and driving. That is why I can sit with any discipline and understand what they are telling me.',
      es: 'Antes de producir juegos, los hice: proyectos de clase, game jams y retos personales de acción, aventura, plataformas, multijugador, terror, puzles y conducción. Por eso puedo sentarme con cualquier disciplina y entender lo que me está contando.',
    },
    lead: { id: 'pkxwL8zD2CU', title: { en: 'Reel of games and projects, 2022', es: 'Reel de juegos y proyectos, 2022' } },
    videos: [
      { id: 'D3DRjt30_e0', title: { en: 'Boost-Up · Car simulation: rally, performance, street', es: 'Boost-Up · Simulación de coches: rally, rendimiento, calle' } },
      { id: 'KS9cFwMeLAI', title: { en: 'Mind Blood · Horror with puzzles', es: 'Mind Blood · Terror con puzles' } },
      { id: 'hK1_HNOlW34', title: { en: 'Tank of Desert · Tank battles with power-ups', es: 'Tank of Desert · Batallas de tanques con potenciadores' } },
      { id: 'm7g5bXhtHHw', title: { en: 'Serious game · Final project prototype', es: 'Serious game · Prototipo de proyecto final' } },
      { id: 'FvWn9m0ifqA', title: { en: 'Higher degree reel · Games and projects', es: 'Reel del grado superior · Juegos y proyectos' } },
      { id: 'VBgTMoosUn0', title: { en: 'Higher degree · Renders, models, texturing', es: 'Grado superior · Renders, modelos, texturizado' } },
    ],
    channel: { en: 'The whole channel on YouTube', es: 'El canal completo en YouTube' },
  },
  talks: {
    id: 'talks', kind: { en: 'Speaking', es: 'Charlas' }, name: { en: 'Talks', es: 'Charlas' }, years: '2018 — 2025',
    role: { en: 'Speaker', es: 'Ponente' },
    summary: {
      en: 'Since 2018 I have given talks, workshops and round tables at events and schools about how games are produced and designed, and about the roles nobody tells you exist. Production is the least visible job in a studio. I like making it visible.',
      es: 'Desde 2018 doy charlas, talleres y mesas redondas en eventos y centros sobre cómo se producen y se diseñan los videojuegos, y sobre los roles que nadie te cuenta que existen. La producción es el trabajo menos visible de un estudio. Me gusta hacerlo visible.',
    },
    featured: {
      when: { en: '13 May 2025', es: '13 de mayo de 2025' },
      name: { en: 'My path in video games, and the roles in the industry', es: 'Mi camino en videojuegos y los roles en la industria del videojuego' },
      where: { en: 'Opening session · XVII Jornadas Audiovisuales, IES Ángel de Saavedra, Córdoba', es: 'Sesión de apertura · XVII Jornadas Audiovisuales, IES Ángel de Saavedra, Córdoba' },
    },
    pressLabel: { en: 'In the press', es: 'En prensa' },
    press: [
      { href: 'https://cordopolis.eldiario.es/mas-noticias/angel-saavedra-pone-contacto-alumnado-profesionales-jornadas-audiovisuales_1_12300312.html', label: 'Cordópolis · elDiario.es' },
      { href: 'https://iesangeldesaavedra.es/exito-en-las-xvii-jornadas-audiovisuales-del-ies-angel-de-saavedra', label: 'IES Ángel de Saavedra' },
      { href: 'https://www.cordobabn.com/articulo/educacion/masterclass-empresas-sector-audiovisual-proyecciones-invitados-honor-protagonizaran-xvll-jornadas-audiovisuales-ies-angel-saavedra/20250512101814224670.html', label: 'Córdoba Buenas Noticias' },
      { href: 'https://www.diariocordoba.com/cultura/2025/05/13/clases-magistrales-cineastas-exito-inspirar-117356538.html', label: 'Diario Córdoba' },
    ],
    topicsLabel: { en: 'What I talk about', es: 'De qué hablo' },
    topics: {
      en: ['What a producer does, and what a producer does not do', 'The map of roles in a studio, department by department', 'Where to start if you want to make games', 'Common myths: “the producer is everyone’s boss”, “QA just plays”'],
      es: ['Qué hace un productor y qué no hace', 'El mapa de roles de un estudio, departamento a departamento', 'Por dónde empezar si quieres hacer videojuegos', 'Mitos comunes: «el productor es el jefe de todos», «QA solo juega»'],
    },
    photos: [
      { name: 'talk-gesture', alt: { en: 'Rafael explaining with his hands, close shot.', es: 'Rafael explicando con las manos, plano corto.' } },
      { name: 'talk-hall', alt: { en: 'The theatre seen from the back row, with Rafael on stage.', es: 'El teatro visto desde la última fila, con Rafael en el escenario.' } },
      { name: 'talk-prototypes', alt: { en: 'Rafael speaking next to a slide about his first prototypes.', es: 'Rafael hablando junto a una diapositiva sobre sus primeros prototipos.' } },
    ],
  },
  diagrams: {
    sprint: {
      steps: [
        { k: { en: 'Work items', es: 'Work items' }, v: { en: 'Azure DevOps data from the sprint', es: 'Datos del sprint en Azure DevOps' } },
        { k: { en: 'AI draft', es: 'Borrador de la IA' }, v: { en: 'Delivered, carried over, unplanned', es: 'Entregado, arrastrado, no planificado' } },
        { k: { en: 'My check', es: 'Mi revisión' }, v: { en: 'Figures and conclusions validated', es: 'Cifras y conclusiones validadas' } },
        { k: { en: 'Sprint review', es: 'Sprint review' }, v: { en: 'Team and stakeholders', es: 'Equipo y stakeholders' } },
      ],
    },
    alter: {
      steps: [
        { k: { en: 'I talk', es: 'Yo hablo' }, v: { en: 'Chat, voice or phone', es: 'Chat, voz o móvil' } },
        { k: { en: '19 skills', es: '19 skills' }, v: { en: 'One short note each', es: 'Una nota corta cada una' } },
        { k: { en: 'Repository', es: 'Repositorio' }, v: { en: 'Instructions and data', es: 'Instrucciones y datos' } },
        { k: { en: 'Screens', es: 'Pantallas' }, v: { en: 'Dashboards and Android app', es: 'Paneles y app Android' } },
      ],
    },
  },
};

/* ───────────────────────── Certificados ───────────────────────── */

const verify = (code) => `https://scrummanager.com/website/c/verify-cert.php?code=${code}`;

export const certificates = {
  title: { en: 'Certificates · Rafael Jiménez Chacón', es: 'Certificados · Rafael Jiménez Chacón' },
  description: {
    en: 'Scrum Master, Product Owner, Kanban, Agile project management, cybersecurity and the rest of my certificates and degrees, with the documents.',
    es: 'Scrum Master, Product Owner, Kanban, Agile Project Management, ciberseguridad y el resto de mis certificados y títulos, con sus documentos.',
  },
  heading: { en: 'Certificates', es: 'Certificados' },
  lead: {
    en: 'Every document is here to be opened. The Scrum Manager ones can also be checked against the issuer’s public register.',
    es: 'Cada documento está aquí para abrirlo. Los de Scrum Manager se pueden comprobar además en el registro público del emisor.',
  },
  groups: [
    {
      id: 'agile', name: { en: 'Agile and project management', es: 'Agilidad y gestión de proyectos' },
      items: [
        { img: 'scrum-master', name: 'Scrum Master', issuer: 'Scrum Manager · European Business Factory', date: { en: '18 Nov 2023', es: '18 nov 2023' }, kind: { en: 'Exam passed', es: 'Examen superado' }, verify: verify('655c821e396c33.34928355') },
        { img: 'product-owner', name: 'Product Owner', issuer: 'Scrum Manager · European Business Factory', date: { en: '16 Dec 2023', es: '16 dic 2023' }, kind: { en: 'Exam passed', es: 'Examen superado' }, verify: verify('65803733696a40.97431903') },
        { img: 'kanban-essentials', name: 'Kanban Essentials', issuer: 'Scrum Manager · European Business Factory', date: { en: '23 Sep 2023', es: '23 sep 2023' }, kind: { en: 'Course', es: 'Curso' }, verify: verify('6512b097283df2.88908069') },
        { img: null, name: 'Agile Foundation', issuer: 'Scrum Manager', date: { en: '2023', es: '2023' }, kind: { en: 'Credential', es: 'Credencial' }, verify: site.scrumManager },
        { img: 'scrum-level', name: { en: 'Scrum Level course', es: 'Curso de Scrum Level' }, issuer: 'Scrum Manager · eLearning', date: { en: '3 Dec 2023', es: '3 dic 2023' }, kind: { en: 'Course', es: 'Curso' }, verify: verify('656d7452dde620.58491527') },
        { img: 'agile-project-management', name: { en: 'Advanced Programme in Agile Project Management', es: 'Programa Avanzado Agile Project Management' }, issuer: { en: 'Publicly funded training (SEPE) · 90 hours', es: 'Formación financiada por el SEPE · 90 horas' }, date: { en: 'Oct 2024', es: 'oct 2024' }, kind: { en: 'Programme', es: 'Programa' } },
      ],
    },
    {
      id: 'tech', name: { en: 'Technology and security', es: 'Tecnología y seguridad' },
      items: [
        { img: 'intro-cybersecurity', name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', date: { en: '26 Nov 2024', es: '26 nov 2024' }, kind: { en: 'Course', es: 'Curso' } },
        { img: 'generacion-digital', name: { en: 'Generación Digital · Digital transformation', es: 'Generación Digital · Transformación digital' }, issuer: 'Escuela de Organización Industrial (EOI)', date: { en: '28 Oct 2024', es: '28 oct 2024' }, kind: { en: 'MOOC', es: 'MOOC' } },
        { img: 'activate-estrategia-digital', name: { en: 'Digital strategy workshop', es: 'Taller de estrategia digital' }, issuer: 'Google Actívate', date: { en: 'Nov 2016', es: 'nov 2016' }, kind: { en: 'Workshop', es: 'Taller' } },
      ],
    },
    {
      id: 'lead', name: { en: 'Leadership and entrepreneurship', es: 'Liderazgo y emprendimiento' },
      items: [
        { img: 'challenge-ue', name: 'ChallengeUE', issuer: { en: 'Universidad Europea de Madrid · Think tank, public speaking and debate, personal leadership, mentoring', es: 'Universidad Europea de Madrid · Think tank, oratoria y debate, liderazgo personal, mentoría' }, date: { en: '20 May 2019', es: '20 may 2019' }, kind: { en: 'Programme', es: 'Programa' } },
        { img: 'activate-emprendimiento', name: { en: 'Entrepreneurship training', es: 'Formación en emprendimiento' }, issuer: 'Google Actívate', date: { en: 'Nov 2016', es: 'nov 2016' }, kind: { en: 'Course', es: 'Curso' } },
      ],
    },
  ],
  educationLabel: { en: 'Degrees', es: 'Títulos' },
  registerLabel: { en: 'Public register', es: 'Registro público' },
  registerText: {
    en: 'My Scrum Manager profile lists my credentials and authority points, kept by the issuer.',
    es: 'Mi perfil de Scrum Manager recoge mis credenciales y puntos de autoridad, y lo mantiene el emisor.',
  },
  registerLink: { en: 'Open my Scrum Manager profile', es: 'Abrir mi perfil de Scrum Manager' },
};
