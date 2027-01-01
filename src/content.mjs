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
  cvPdf: '/assets/cv/Rafael-Jimenez-Chacon-CV.pdf',
  photoCredit: 'Mª Teresa Ivars',
  year: 2026,
};

export const ui = {
  role: { en: 'AI Product & Workflow Lead · IT Project Manager & Scrum Master', es: 'AI Product & Workflow Lead · IT Project Manager y Scrum Master' },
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
  cv: { en: 'Download CV', es: 'Descargar CV' },
  cvShort: { en: 'CV', es: 'CV' },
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

// «Hoy» sale de la fecha en que se construye la web; una acción de GitHub la reconstruye cada mes.
const month = (ahead = 0) => {
  const d = new Date();
  const n = d.getUTCFullYear() * 12 + d.getUTCMonth() + ahead;
  return `${Math.floor(n / 12)}-${String((n % 12) + 1).padStart(2, '0')}`;
};

export const timeline = {
  from: '2012-01',
  to: month(8), // un poco más allá de hoy, para que «hoy» y su etiqueta no toquen el borde
  now: month(),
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
    { id: 'elkio', role: { en: 'AI Product & Workflow Lead', es: 'AI Product & Workflow Lead' }, lane: 'product', from: '2026-11', to: 'now', ch: 'product', label: { en: 'Elkio Studio', es: 'Elkio Studio' } },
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
  title: { en: 'Rafael Jiménez Chacón · AI Product & Workflow Lead, IT Project Manager & Scrum Master', es: 'Rafael Jiménez Chacón · AI Product & Workflow Lead, IT Project Manager y Scrum Master' },
  description: {
    en: 'I build the way teams work with AI: workflows, rules and training. IT Project Manager and Scrum Master with a game production background.',
    es: 'Construyo la forma en que los equipos trabajan con IA: flujos, reglas y formación. IT Project Manager y Scrum Master con base en producción de videojuegos.',
  },
  statement: {
    en: 'I build the way teams work with AI. I design the workflows, write the rules, train the people and follow up until it is part of their method. Behind that are years of getting software and games shipped: planning the work, making dependencies visible and getting things out of the door.',
    es: 'Construyo la forma en que los equipos trabajan con IA. Diseño los flujos, escribo las reglas, formo a las personas y hago el seguimiento hasta que forma parte de su método. Detrás hay años sacando adelante software y videojuegos: planificar, hacer visibles las dependencias y que las cosas lleguen a publicarse.',
  },
  facts: [
    { k: { en: 'Now', es: 'Hoy' }, v: { en: 'IT Project Manager & Scrum Master at Raona. Main client: Linde, digital products for home healthcare.', es: 'IT Project Manager y Scrum Master en Raona. Cliente principal: Linde, productos digitales de atención sanitaria a domicilio.' } },
    { k: { en: 'Also', es: 'Además' }, v: { en: 'AI Product & Workflow Lead at Elkio Studio.', es: 'AI Product & Workflow Lead en Elkio Studio.' } },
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
    hint: { en: 'Drag the handle or move the mouse over the chart: at every date you will see what I was doing.', es: 'Arrastra el mando o pasa el ratón por el gráfico: en cada fecha verás qué estaba haciendo.' },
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
      es: 'Leo mi carrera igual que leo un proyecto: con carriles que avanzan en paralelo, unos cuantos hitos y una línea que marca el día de hoy. Cada barra abre su capítulo.',
    },
    link: { en: 'Open the full story', es: 'Abrir la historia completa' },
  },
  work: {
    label: { en: 'What I do', es: 'Lo que hago' },
    title: { en: 'Four kinds of work, one way of running them', es: 'Cuatro tipos de trabajo, una misma forma de llevarlos' },
    rows: [
      {
        name: { en: 'AI in teams', es: 'IA en los equipos' },
        text: {
          en: 'I work with AI every day and at a high level: Claude and Claude Code, ChatGPT and Codex, Gemini, NotebookLM. I choose the right one for each job and I bring it into teams. I set the rules, train the people and follow up until it is part of their method, always with someone checking each result before it goes out.',
          es: 'Trabajo con IA todos los días y a alto nivel: Claude y Claude Code, ChatGPT y Codex, Gemini, NotebookLM. Elijo la adecuada para cada trabajo y la llevo a los equipos. Marco las reglas, formo a las personas y hago el seguimiento hasta que forma parte de su metodología, siempre con alguien revisando cada resultado antes de que salga.',
        },
        tags: ['Claude Code', 'ChatGPT · Codex', 'Gemini', 'NotebookLM'],
        proof: { to: 'projects#alter-ego', label: { en: 'Alter Ego', es: 'Alter Ego' } },
      },
      {
        name: { en: 'Delivery', es: 'Entrega' },
        text: {
          en: 'I turn priorities into sprint plans and keep scope, risks, dependencies and team capacity where everyone can see them. That way, when something changes, the people who have to decide know what each option costs before they choose.',
          es: 'Convierto las prioridades en planes de sprint y dejo a la vista el alcance, los riesgos, las dependencias y la capacidad del equipo. Así, cuando algo cambia, quien tiene que decidir sabe lo que cuesta cada opción antes de elegir.',
        },
        tags: ['Scrum', 'Kanban', 'Azure DevOps', 'Jira'],
        proof: { to: 'projects#raona', label: { en: 'Raona · Linde', es: 'Raona · Linde' } },
      },
      {
        name: { en: 'Production', es: 'Producción' },
        text: {
          en: 'I take a game from pre-production to release, with programming, design, art and QA working in the same direction. I look after the roadmaps and the milestones, and also the conversations that keep a team together when the pressure is on.',
          es: 'Llevo un juego desde la preproducción hasta su publicación, con programación, diseño, arte y QA trabajando en la misma dirección. Me ocupo de los roadmaps y de los hitos, y también de las conversaciones que mantienen unido a un equipo cuando hay presión.',
        },
        tags: ['Roadmaps', 'Milestones', 'Risk', 'Unity · Unreal'],
        proof: { to: 'projects#histera', label: { en: 'Histera', es: 'Histera' } },
      },
      {
        name: { en: 'Product', es: 'Producto' },
        text: {
          en: 'I look after the direction and the scope of the product: the vision, the MVP, the backlog and the acceptance criteria. Because I trained as a game designer, I never lose sight of what the person using it is going to feel.',
          es: 'Me ocupo de la dirección y del alcance del producto: la visión, el MVP, el backlog y los criterios de aceptación. Como me formé como diseñador de videojuegos, no pierdo de vista lo que va a sentir la persona que lo use.',
        },
        tags: ['Discovery', 'MVP', 'Backlog', 'UX'],
        proof: { to: 'projects#elkio', label: { en: 'Elkio Studio', es: 'Elkio Studio' } },
      },
    ],
  },
  resume: {
    label: { en: 'Résumé', es: 'Currículum' },
    title: { en: 'The short version', es: 'La versión corta' },
    experienceTitle: { en: 'Experience', es: 'Experiencia' },
    experience: [
      { when: { en: 'Sep 2025 — Now', es: 'Sep 2025 — Hoy' }, role: { en: 'IT Project Manager / IT Scrum Master', es: 'IT Project Manager / IT Scrum Master' }, org: { en: 'Raona · Barcelona, remote', es: 'Raona · Barcelona, en remoto' }, note: { en: 'Main client: Linde, as IT Scrum Master since March 2026.', es: 'Cliente principal: Linde, como IT Scrum Master desde marzo de 2026.' } },
      { when: { en: 'Nov 2026 — Now', es: 'Nov 2026 — Hoy' }, role: { en: 'AI Product & Workflow Lead', es: 'AI Product & Workflow Lead' }, org: { en: 'Elkio Studio · Remote, part-time', es: 'Elkio Studio · En remoto, a tiempo parcial' }, note: { en: 'I lead how the studio works with AI: shared playbook, rules and reusable skills.', es: 'Llevo la forma de trabajar con IA del estudio: playbook común, reglas y skills reutilizables.' } },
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
      en: 'Scrum Master, Product Owner, Kanban Essentials and Agile Foundation (Scrum Manager). Advanced Programme in Agile Project Management. Cisco Certified Support Technician (CCST) Cybersecurity. Introduction to Cybersecurity (Cisco Networking Academy).',
      es: 'Scrum Master, Product Owner, Kanban Essentials y Agile Foundation (Scrum Manager). Programa Avanzado de Agile Project Management. Cisco Certified Support Technician (CCST) Cybersecurity. Introduction to Cybersecurity (Cisco Networking Academy).',
    },
    certsLink: { en: 'All certificates', es: 'Todos los certificados' },
    toolboxTitle: { en: 'Toolbox', es: 'Herramientas' },
    toolbox: [
      { k: { en: 'AI', es: 'IA' }, v: { en: 'Claude · Claude Code · ChatGPT · Codex · Gemini · NotebookLM', es: 'Claude · Claude Code · ChatGPT · Codex · Gemini · NotebookLM' } },
      { k: { en: 'Method', es: 'Método' }, v: { en: 'Scrum · Kanban · Lean · Roadmaps and milestones · Risk · Capacity · KPIs and OKRs', es: 'Scrum · Kanban · Lean · Roadmaps e hitos · Riesgos · Capacidad · KPI y OKR' } },
      { k: { en: 'Tools', es: 'Programas' }, v: { en: 'Azure DevOps · Jira · Confluence · Microsoft 365 · Microsoft Project · Trello · Notion · Git', es: 'Azure DevOps · Jira · Confluence · Microsoft 365 · Microsoft Project · Trello · Notion · Git' } },
      { k: { en: 'Making', es: 'Creación' }, v: { en: 'Unity · Unreal · Game design · Prototyping', es: 'Unity · Unreal · Diseño de juego · Prototipado' } },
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
    en: 'From a mechanic’s workshop to game production and software delivery: the story of Rafael Jiménez Chacón on a timeline.',
    es: 'De un taller mecánico a la producción de videojuegos y la entrega de software: la historia de Rafael Jiménez Chacón en una línea de tiempo.',
  },
  heading: { en: 'From engines to games to shipping software', es: 'De los motores a los videojuegos, y de ahí a entregar software' },
  lead: {
    en: 'I have lived in several cities and worked with teams across countries. Wherever the project is, I settle in quickly and feel at home with the people I am building it with.',
    es: 'He vivido en varias ciudades y he trabajado con equipos de distintos países. Esté donde esté el proyecto, me adapto rápido y me siento en casa con la gente con la que lo construyo.',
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
          'Video games have pulled at me for as long as I can remember. I grew up in the shadow of the first PlayStation, with classics like Crash Bandicoot and Gran Turismo. I spent countless hours exploring the worlds of the Super Nintendo with Super Mario World and The Legend of Zelda: A Link to the Past, and the Game Boy came with me everywhere, loaded with Tetris, Pac-Man and Pokémon.',
          'Those games did more than entertain me: they made me want to create them. Making video games was the plan I had as a child, like the kid who says he wants to be an astronaut when he grows up: something that could happen, but that I never imagined would happen in my own life.',
        ],
        es: [
          'Los videojuegos me han atraído desde que tengo memoria. Crecí a la sombra de la primera PlayStation, con clásicos como Crash Bandicoot y Gran Turismo. Pasé horas incontables explorando los mundos de la Super Nintendo con Super Mario World y The Legend of Zelda: A Link to the Past, y la Game Boy me acompañaba a todas partes con Tetris, Pac-Man y Pokémon.',
          'Aquellos juegos no solo me entretenían: despertaron en mí las ganas de crearlos. Hacer videojuegos era el plan que tenía cuando era un niño, como el niño que dice que de mayor quiere ser astronauta: algo que podía pasar, pero que no me imaginaba que fuera a pasar en mi vida.',
        ],
      },
    },
    {
      id: 'engines', years: '2012 — 2015', at: '2015-08', bars: ['zoco', 'cga'],
      place: { en: 'Córdoba', es: 'Córdoba' },
      title: { en: 'Engines first', es: 'Primero, los motores' },
      body: {
        en: [
          'With that feeling that making games belonged to another life, I went for the other great passion of my life, one that felt more real, something I could get my hands on: motor racing. I studied vehicle electromechanics and then worked as a mechanic.',
          'I was good at it, and I left the workshop with three things that stay with me: discipline, the habit of diagnosing a problem before touching anything, and a passion for motorsport that came out stronger than ever.',
          'And I have always thought that, in a zombie apocalypse, this would be my secret skill to survive it: while everyone else is running, I will already have the car started.',
        ],
        es: [
          'Con esa sensación de que hacer videojuegos era cosa de otra vida, me fui a la otra gran pasión de mi vida, una que veía más real, más práctica: el mundo del motor. Estudié electromecánica de vehículos y después trabajé como mecánico.',
          'Se me daba bien, y del taller salí con tres cosas que se han quedado conmigo: la disciplina, la costumbre de diagnosticar un problema antes de tocar nada y una pasión por el automovilismo que salió más reforzada que nunca.',
          'Y siempre he pensado que, en un apocalipsis zombi, esta sería mi skill secreta para sobrevivir: mientras los demás corren, yo ya tengo el coche arrancado.',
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
          'Even so, making video games was still there, like an itch inside my head that I could not scratch and that called me every single day. At twenty I decided to take the step and turn that childhood dream into my profession.',
          'I moved to Barcelona and enrolled in a double higher degree: 3D Animation, Games and Interactive Environments on one side, and Virtual Worlds, Augmented Reality and Gamification on the other. There I learned the fundamentals of making games and tried one role after another: I learned art, animation and illustration, and I learned to design and to program. Design and programming came naturally to me, design above all, and still production was where I stood out: it brought together everything I had learned with what I already had in me. Whenever a team needed someone to lead people, I stepped up and took the reins.',
          'I also threw myself into game jams, and there have been many: in Málaga at the Polo Digital, in Córdoba, two years running at Telefónica’s talent event in Madrid, two at the Universidad Europea, one of which I led, and several times at the Seville Game Jam. I came away with prizes, among them best game in Málaga and best sound.',
        ],
        es: [
          'Aun así, hacer videojuegos seguía ahí, como un picor dentro de la cabeza que no podía rascarme y que me llamaba todos los días. A los veinte años decidí dar el paso y convertir aquel sueño de niño en mi oficio.',
          'Me fui a Barcelona y me matriculé en un doble grado superior: Animaciones 3D, Juegos y Entornos Interactivos por un lado, y Mundos Virtuales, Realidad Aumentada y Gamificación por otro. Allí aprendí los fundamentos de la creación de videojuegos y fui probando un rol tras otro: aprendí arte, animación e ilustración, y aprendí a diseñar y a programar. El diseño y la programación se me daban bien, sobre todo el diseño, y aun así donde destacaba era en la producción: ahí se juntaba todo lo que había aprendido con lo que ya llevaba dentro. Cuando un equipo necesitaba a alguien que dirigiera a las personas, daba el paso y tomaba las riendas.',
          'También me lancé a las game jams, y han sido muchas: en Málaga, en el Polo Digital; en Córdoba; dos años seguidos en la de talento de Telefónica, en Madrid; dos en la Universidad Europea, una de ellas liderándola, y varias veces en la Game Jam de Sevilla. De allí me llevé premios, entre ellos el de mejor juego en Málaga y el de mejor sonido.',
        ],
      },
    },
    {
      id: 'studios', years: '2018', at: '2018-10', bars: ['ireal', 'teot'],
      place: { en: 'Madrid · Barcelona', es: 'Madrid · Barcelona' },
      title: { en: 'First studios', es: 'Los primeros estudios' },
      body: {
        en: [
          'My first work experience was an internship as Studio Assistant at i-Real Studios, an animation studio in Madrid. I supported the production teams and saw from the inside how a production works, what its stages are and which problems almost always turn up along the way.',
          'During that same year I also took part in the birth of a game in Barcelona: TEOT, The Evolution of Time, a real-time strategy game in which the player grows a village through the ages. I helped find and build the core team, wrote the base design document and defined pre-production. When that stage ended I found the chance to keep growing straight at university, and I took it. The project carried on and eventually became Ancient Cities, by Uncasual Games.',
        ],
        es: [
          'Mi primera experiencia de trabajo fueron las prácticas como Studio Assistant en i-Real Studios, un estudio de animación de Madrid. Allí apoyé a los equipos de producción y vi desde dentro cómo funciona una producción, cuáles son sus etapas y qué problemas aparecen casi siempre por el camino.',
          'Ese mismo año participé además en el nacimiento de un juego en Barcelona: TEOT, The Evolution of Time, un juego de estrategia en tiempo real en el que el jugador hace crecer una aldea a lo largo de las épocas. Ayudé a buscar y a formar el equipo inicial, escribí el documento base de diseño y definí la preproducción. Al terminar esa etapa encontré la oportunidad de seguir creciendo directamente en la universidad, y la aproveché. El proyecto siguió adelante y acabó convirtiéndose en Ancient Cities, de Uncasual Games.',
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
          'I wanted to go deeper into what is specific to game production, so I joined the Universidad Europea de Madrid for a degree in Video Game Design. Arriving with experience and a solid base let me get much more out of university: I could organise my time well and, at the same time, take part in other projects.',
          'In those years I also started giving talks, workshops and round tables at video game events and schools. I shared my view as a producer and what making games in Spain is really like. I was also selected for ChallengeUE, the university’s high-performance programme on leadership, public speaking and debate. We were a small group, and it prepared us to become high-impact professionals and to represent the university later in the working world.',
        ],
        es: [
          'Quería profundizar en lo específico de la producción de videojuegos, así que entré en la Universidad Europea de Madrid para hacer el Grado en Diseño de Videojuegos. Llegar con experiencia y con una base sólida me permitió aprovechar mucho más la etapa universitaria: pude organizar bien mi tiempo y, a la vez, participar en otros proyectos.',
          'En esos años empecé también a dar charlas, talleres y mesas redondas en eventos de videojuegos y en centros de formación. En ellas contaba mi visión como productor y cómo es de verdad hacer videojuegos en España. Además me seleccionaron para ChallengeUE, el programa de alto rendimiento de la universidad sobre liderazgo, oratoria y debate. Éramos un grupo reducido, y allí nos preparaban para ser profesionales de alto impacto y representar después a la universidad en el mundo laboral.',
        ],
      },
      more: { to: 'projects#talks', label: { en: 'The talks', es: 'Las charlas' } },
    },
    {
      id: 'atalaya', years: '2021 — 2022', at: '2022-03', bars: ['atalaya'],
      place: { en: 'Madrid', es: 'Madrid' },
      title: { en: 'Atalaya Games', es: 'Atalaya Games' },
      body: {
        en: [
          'With former colleagues and university classmates I put together a development team of our own and we founded Atalaya Games, an indie studio focused on a mythology card game for PC and mobile. I took care of production: coordinating the departments, writing the user stories and making sure everyone’s work fitted with everyone else’s.',
        ],
        es: [
          'Con antiguos compañeros de trabajo y de universidad formé un equipo de desarrollo propio y fundamos Atalaya Games, un estudio indie centrado en un juego de cartas de mitología para PC y móvil. Yo me ocupé de la producción: coordinar los departamentos, escribir las historias de usuario y conseguir que el trabajo de cada uno encajara con el de los demás.',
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
          'At StickyLock I was Producer and Project Manager on Histera, a free-to-play multiplayer shooter for PC, PS5 and Xbox in which the map changes in the middle of the match. I led the Mallorca team, 25 people inside a project of around 70 working between the Netherlands and Spain.',
          'It was also where I proved myself with an international team, above all with the Netherlands. I ran production hand in hand with the head of production, who was based in another country, held meetings in other languages and came out a far better communicator, in Spanish and in English, with people from anywhere.',
          'It was the stage that made me grow most as a manager. I looked after the whole production cycle, from planning and defining milestones to quality control and communication between departments, and I used those years to train in agile methodologies. The game reached Early Access and, shortly afterwards, StickyLock closed. I took with me much of what I know today about managing projects and working as a team.',
        ],
        es: [
          'En StickyLock fui Producer y Project Manager de Histera, un shooter multijugador gratuito para PC, PS5 y Xbox en el que el escenario cambia en mitad de la partida. Dirigí al equipo de Mallorca, 25 personas dentro de un proyecto en el que trabajábamos unas 70 entre Países Bajos y España.',
          'Allí demostré además lo que valgo con un equipo internacional, sobre todo con Países Bajos. Llevé la producción mano a mano con el jefe de producción, que estaba en otro país, mantuve reuniones en otros idiomas y salí comunicando mucho mejor, en español y en inglés, con gente de cualquier parte.',
          'Fue la etapa que más me hizo crecer como gestor. Me ocupé del ciclo completo de producción, desde la planificación y la definición de hitos hasta el control de calidad y la comunicación entre departamentos, y aproveché esos años para formarme en metodologías ágiles. El juego llegó a Early Access y, poco después, StickyLock cerró. De allí me llevé mucho de lo que sé hoy sobre gestionar proyectos y trabajar en equipo.',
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
          'While producing Histera I wanted to put a name and a method to what I was already doing every day. I certified as Scrum Master and Product Owner with Scrum Manager, took their Kanban course and, later, an advanced programme in Agile Project Management and an introductory cybersecurity course from Cisco Networking Academy, and I passed Cisco’s CCST Cybersecurity certification.',
          'In May 2025 I went back to Córdoba to open the XVII Jornadas Audiovisuales at IES Ángel de Saavedra with a talk about my path and the roles in the industry. I told the students the truth: I did not start out knowing any of this. I was sitting where they were, wondering whether making video games was madness or a possible dream.',
        ],
        es: [
          'Mientras producía Histera quise ponerle nombre y método a lo que ya hacía a diario. Me certifiqué como Scrum Master y Product Owner con Scrum Manager, hice su curso de Kanban y, más adelante, un programa avanzado de Agile Project Management y un curso de introducción a la ciberseguridad de Cisco Networking Academy, además de aprobar la certificación CCST Cybersecurity de Cisco.',
          'En mayo de 2025 volví a Córdoba para abrir las XVII Jornadas Audiovisuales del IES Ángel de Saavedra con una charla sobre mi camino y los roles de la industria. A los alumnos les dije la verdad: yo no empecé sabiendo todo esto. Estaba sentado donde estaban ellos, preguntándome si hacer videojuegos era una locura o un sueño posible.',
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
          'The video game industry was going through a very hard time, with layoffs becoming more and more frequent, and I chose to take my production experience to a technology company.',
          'Today I work at Raona, a technology consultancy in Barcelona, as IT Project Manager and Scrum Master. My main assignment is Linde, where I support an international team that builds and maintains digital products for home healthcare: web and mobile applications, CRM and logistics tools. Beyond Linde, I have also worked on projects for Grupo Planeta, Wolters Kluwer, Esteve, GDELS and GENinCode.',
          'The change of sector was smaller than it looks. Game production taught me to run projects in which teams with different priorities have to agree on what gets delivered and when, and that is exactly what I do now with software.',
        ],
        es: [
          'La industria del videojuego atravesaba un momento muy difícil, con despidos cada vez más frecuentes, y decidí llevar mi experiencia en producción a una tecnológica.',
          'Hoy trabajo en Raona, una consultora tecnológica de Barcelona, como IT Project Manager y Scrum Master. Mi asignación principal es Linde, donde acompaño a un equipo internacional que desarrolla y mantiene productos digitales de atención sanitaria a domicilio: aplicaciones web y móviles, CRM y herramientas de logística. Además de Linde, he trabajado en proyectos para Grupo Planeta, Wolters Kluwer, Esteve, GDELS y GENinCode.',
          'El cambio de sector fue menor de lo que parece. La producción de videojuegos me enseñó a llevar proyectos en los que equipos con prioridades distintas tienen que ponerse de acuerdo en qué se entrega y cuándo, y eso es justo lo que hago ahora con el software.',
        ],
      },
      more: { to: 'projects#raona', label: { en: 'How I work there', es: 'Cómo trabajo allí' } },
    },
    {
      id: 'product', years: '2026 →', at: '2027-01', bars: ['elkio', 'm-alter'],
      place: { en: 'Remote', es: 'En remoto' },
      title: { en: 'Product, design, and AI as part of the job', es: 'Producto, diseño y la IA como parte del oficio' },
      body: {
        en: [
          'Since November 2026 I have also been part of Elkio Studio, a small digital product studio, where I am AI Product & Workflow Lead: I lead how the studio works with AI, design the product and manage the project. It is where the two halves of my profile meet: management and design.',
          'And I work with AI every day. At home I built Alter Ego, a personal system of nineteen skills that runs on Claude and organises my day-to-day. I treat AI the way I would treat a new team: with clear rules, in small batches, and reviewing the work before calling it done. And I know how to get a team working this way: choosing the tools, writing the rules and following up until it sticks.',
          'What I want from here is more responsibility: product, programme and production, with management and design in the same pair of hands.',
        ],
        es: [
          'Desde noviembre de 2026 formo parte además de Elkio Studio, un estudio pequeño de productos digitales, donde soy AI Product & Workflow Lead: llevo la forma de trabajar con IA, diseño el producto y gestiono el proyecto. Es donde se juntan las dos mitades de mi perfil: la gestión y el diseño.',
          'Y trabajo con IA todos los días. En casa construí Alter Ego, un sistema personal de diecinueve skills que funciona sobre Claude y me organiza el día a día. Trato a la IA como trataría a un equipo nuevo: con reglas claras, en lotes pequeños y revisando el trabajo antes de darlo por bueno. Y sé preparar a un equipo para trabajar así: elegir las herramientas, escribir las reglas y hacer el seguimiento hasta que se asienta.',
          'Lo que quiero a partir de aquí es más responsabilidad: producto, programa y producción, con la gestión y el diseño en las mismas manos.',
        ],
      },
      more: { to: 'projects#alter-ego', label: { en: 'Alter Ego, explained', es: 'Alter Ego, explicado' } },
    },
  ],
  off: {
    label: { en: 'Off the clock', es: 'Fuera de horario' },
    title: { en: 'The rest of the person', es: 'El resto de la persona' },
    items: [
      { k: { en: 'Motorsport', es: 'Motor' }, v: { en: 'I still follow racing, and I watch it the way I watch a production: strategy, pit windows and risk.', es: 'Sigo las carreras, y las miro como miro una producción: estrategia, ventanas de parada y riesgo.' } },
      { k: { en: 'Games', es: 'Videojuegos' }, v: { en: 'I never stopped playing. I play almost everything, and every game teaches me something about how it was made.', es: 'Nunca he dejado de jugar. Juego a casi todo, y cada juego me enseña algo sobre cómo está hecho.' } },
      { k: { en: 'Screen', es: 'Pantalla' }, v: { en: 'Film and anime, depending on the week.', es: 'Cine y anime, según la semana.' } },
      { k: { en: 'Reading', es: 'Lecturas' }, v: { en: 'Psychology, philosophy, science and history. Understanding how people work is what has helped me most to work with them.', es: 'Psicología, filosofía, ciencia e historia. Entender cómo funcionan las personas es lo que más me ha ayudado a trabajar con ellas.' } },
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
    es: 'Videojuegos que llegaron a sus jugadores, software que usan pacientes, un producto en marcha y un sistema que me he construido yo. Están ordenados por tamaño, no por fecha.',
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
      gallery: {
        credit: { en: 'Official screenshots · StickyLock Studios', es: 'Capturas oficiales · StickyLock Studios' },
        shots: [
          { name: 'histera-1', alt: { en: 'First-person view: an on-screen warning says one map is glitching into another.', es: 'Vista en primera persona: un aviso en pantalla dice que un mapa se está fundiendo con otro.' } },
          { name: 'histera-2', alt: { en: 'A street turning red as a piece of another map breaks in.', es: 'Una calle que se vuelve roja mientras irrumpe un trozo de otro mapa.' } },
          { name: 'histera-3', alt: { en: 'A fighter with a spear over ground glowing orange.', es: 'Un luchador con una lanza sobre un suelo que brilla en naranja.' } },
          { name: 'histera-4', alt: { en: 'A snowy base under fire.', es: 'Una base nevada bajo fuego.' } },
          { name: 'histera-5', alt: { en: 'A forest clearing crossed by teal glitch lines.', es: 'Un claro de bosque cruzado por líneas turquesa del fallo.' } },
        ],
      },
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
      gallery: {
        credit: { en: 'Official Ancient Cities screenshots · Uncasual Games', es: 'Capturas oficiales de Ancient Cities · Uncasual Games' },
        shots: [
          { name: 'cities-1', alt: { en: 'A snowy Neolithic settlement seen from above.', es: 'Un poblado neolítico nevado visto desde arriba.' } },
          { name: 'cities-2', alt: { en: 'A village of long houses with cattle.', es: 'Una aldea de casas alargadas con ganado.' } },
          { name: 'cities-3', alt: { en: 'Villagers harvesting a wheat field.', es: 'Aldeanos segando un campo de trigo.' } },
          { name: 'cities-4', alt: { en: 'Tents in the morning mist.', es: 'Tiendas entre la niebla de la mañana.' } },
          { name: 'cities-5', alt: { en: 'A lit house and a campfire at night.', es: 'Una casa iluminada y una hoguera de noche.' } },
          { name: 'cities-6', alt: { en: 'A stone circle with the sun behind it.', es: 'Un círculo de piedras con el sol detrás.' } },
        ],
      },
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
      lesson: { en: 'Starting in a small team forces you to understand everything.', es: 'Empezar en un equipo pequeño te obliga a entenderlo todo.' },
    },
    {
      id: 'raona', kind: { en: 'Software delivery', es: 'Entrega de software' }, name: 'Raona · Linde', years: { en: '2025 — Now', es: '2025 — Hoy' },
      role: { en: 'IT Project Manager / IT Scrum Master', es: 'IT Project Manager / IT Scrum Master' },
      summary: {
        en: 'Raona is a technology consultancy in Barcelona. I coordinate IT projects for its clients, and most of my time goes to Linde: an international team that delivers and maintains digital products for home healthcare, including web and mobile applications, CRM and logistics tools. Beyond Linde, I have also worked on projects for Grupo Planeta, Wolters Kluwer, Esteve, GDELS and GENinCode.',
        es: 'Raona es una consultora tecnológica de Barcelona. Coordino proyectos de IT para sus clientes, y la mayor parte de mi tiempo va a Linde: un equipo internacional que entrega y mantiene productos digitales de atención sanitaria a domicilio, con aplicaciones web y móviles, CRM y herramientas de logística. Además de Linde, he trabajado en proyectos para Grupo Planeta, Wolters Kluwer, Esteve, GDELS y GENinCode.',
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
      gallery: {
        credit: { en: 'Real screens of Alter Ego, with sample data', es: 'Pantallas reales de Alter Ego, con datos de ejemplo' },
        shots: [
          { name: 'alter-1', alt: { en: 'The task board: today, coming up and side quests, with sample tasks.', es: 'El tablero de tareas: hoy, próximamente y misiones secundarias, con tareas de ejemplo.' } },
          { name: 'alter-2', alt: { en: 'The inventory: a character sheet with a level and today’s missions.', es: 'El inventario: una ficha de personaje con su nivel y las misiones de hoy.' } },
          { name: 'alter-3', alt: { en: 'The gym panel: the day’s routine and the muscles it works.', es: 'El panel de gimnasio: la rutina del día y los músculos que trabaja.' } },
          { name: 'alter-4', alt: { en: 'The music panel: a turntable and the playlists.', es: 'El panel de música: un tocadiscos y las listas.' } },
          { name: 'alter-5', alt: { en: 'The culture panel: films, series, anime, reading and games to get through.', es: 'El panel de cultura: películas, series, anime, lecturas y juegos pendientes.' } },
        ],
      },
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
      diagramCaption: {
        en: 'How Alter Ego is put together.',
        es: 'Cómo está montado Alter Ego.',
      },
    },
    {
      id: 'elkio', kind: { en: 'Product', es: 'Producto' }, name: 'Elkio Studio', years: { en: '2026 — Now', es: '2026 — Hoy' },
      role: { en: 'AI Product & Workflow Lead', es: 'AI Product & Workflow Lead' },
      summary: {
        en: 'A small studio building digital products that works with AI from day one, and I lead how. I also own product direction, design and project management, starting with the studio’s first product, UsTwo.',
        es: 'Un estudio pequeño de productos digitales que trabaja con IA desde el primer día, y yo llevo el cómo. Además llevo la dirección del producto, el diseño y la gestión del proyecto, empezando por el primer producto del estudio, UsTwo.',
      },
      facts: [
        ['role', { en: 'AI Product & Workflow Lead. Part-time', es: 'AI Product & Workflow Lead. A tiempo parcial' }],
        ['product', { en: 'UsTwo', es: 'UsTwo' }],
        ['stack', { en: 'AI-assisted workflows · Claude Code · Codex', es: 'Flujos de trabajo con IA · Claude Code · Codex' }],
        ['period', { en: 'Nov 2026 — Now', es: 'Nov 2026 — Hoy' }],
      ],
      listLabel: 'do',
      bullets: {
        en: [
          'Built the studio’s AI operating model: a shared playbook, written rules and reusable skills that each person’s AI assistant reads before working.',
          'Designed AI workflows the whole team understands: product, art and development each work with their own AI, on one source of truth.',
          'Use AI to explore ideas, document the product, prototype and build, with a human review before anything is accepted.',
          'Define the product vision, MVP, backlog, user stories and acceptance criteria.',
          'Shape user journeys, interaction flows and visual direction.',
        ],
        es: [
          'Monté el modelo operativo de IA del estudio: un playbook común, reglas escritas y skills reutilizables que el asistente de cada persona lee antes de trabajar.',
          'Diseñé flujos de trabajo con IA que todo el equipo entiende: producto, arte y desarrollo trabajan cada uno con su IA, sobre una única fuente de verdad.',
          'Uso la IA para explorar ideas, documentar el producto, prototipar y construir, con revisión humana antes de dar nada por bueno.',
          'Defino la visión de producto, el MVP, el backlog, las historias de usuario y los criterios de aceptación.',
          'Doy forma a los recorridos de usuario, los flujos de interacción y la dirección visual.',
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
      note: {
        en: 'Sadly there is nothing I can show from this project: a copyright problem took its material away and it was left in limbo, with nothing we could do.',
        es: 'Por desgracia no puedo enseñar nada de este proyecto: un problema de derechos de autor se llevó su material y se quedó en el limbo, sin que pudiéramos hacer nada.',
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
    gallery: {
      credit: { en: 'Stills from my own prototype videos', es: 'Fotogramas de los vídeos de mis prototipos' },
      shots: [
      { name: 'early-1', alt: { en: 'A blue rally car on a forest circuit in Boost-Up.', es: 'Un coche de rally azul en un circuito de bosque en Boost-Up.' } },
      { name: 'early-2', alt: { en: 'Boost-Up mode selection: rally, arcade and circuit.', es: 'Selección de modo en Boost-Up: rally, arcade y circuito.' } },
      { name: 'early-3', alt: { en: 'A red tank in a desert canyon under a railway bridge, in Tank of Desert.', es: 'Un tanque rojo en un cañón del desierto bajo un puente de tren, en Tank of Desert.' } },
      { name: 'early-4', alt: { en: 'A dim bathroom with a red bathtub in the horror game Mind Blood.', es: 'Un baño en penumbra con una bañera roja en el juego de terror Mind Blood.' } },
      { name: 'early-5', alt: { en: 'A shape-matching level in the serious game prototype.', es: 'Un nivel de emparejar formas en el prototipo de serious game.' } },
      { name: 'early-6', alt: { en: 'A red figure with a chrome visor textured in Substance.', es: 'Una figura roja con visor cromado texturizada en Substance.' } },
      { name: 'early-7', alt: { en: 'Three turquoise character masks, concept art.', es: 'Tres máscaras turquesa de personaje, arte conceptual.' } },
      { name: 'early-8', alt: { en: 'An augmented reality minigame: blocks rising from a printed marker held in a hand.', es: 'Un minijuego de realidad aumentada: bloques que salen de un marcador impreso en una mano.' } },
      ],
    },
    channel: { en: 'The whole channel on YouTube', es: 'El canal completo en YouTube' },
  },
  talks: {
    id: 'talks', kind: { en: 'Speaking', es: 'Charlas' }, name: { en: 'Talks', es: 'Charlas' }, years: '2018 — 2025',
    role: { en: 'Speaker', es: 'Ponente' },
    summary: {
      en: 'Since 2018 I have given talks, workshops and round tables at events and schools about how games are produced and designed, and about the roles nobody tells you exist. Production is the least visible job in a studio. I like making it visible.',
      es: 'Desde 2018 doy charlas, talleres y mesas redondas en eventos y centros de formación. Hablo de cómo se producen y se diseñan los videojuegos, y de los roles que nadie te cuenta que existen. La producción es el trabajo menos visible de un estudio, y a mí me gusta hacerlo visible.',
    },
    events: [
      {
        when: { en: '13 May 2025', es: '13 de mayo de 2025' },
        name: { en: 'My path in video games, and the roles in the industry', es: 'Mi camino en videojuegos y los roles en la industria del videojuego' },
        where: { en: 'Opening session · XVII Jornadas Audiovisuales, IES Ángel de Saavedra, Córdoba', es: 'Sesión de apertura · XVII Jornadas Audiovisuales, IES Ángel de Saavedra, Córdoba' },
      },
      {
        when: { en: 'March 2020', es: 'Marzo de 2020' },
        name: { en: 'Interview at the AULA education fair', es: 'Entrevista en la feria AULA' },
        where: { en: 'IFEMA, Madrid · At the Universidad Europea stand, for the GacelaRT channel', es: 'IFEMA, Madrid · En el stand de la Universidad Europea, para el canal GacelaRT' },
        link: { href: 'https://www.youtube.com/watch?v=Ms8rLih8ijk', label: { en: 'Watch on YouTube', es: 'Ver en YouTube' } },
      },
      {
        when: { en: '7 March 2019', es: '7 de marzo de 2019' },
        name: { en: 'Round table at the Universidad Europea Open Days', es: 'Mesa redonda en los Open Days de la Universidad Europea' },
        where: { en: 'Santiago Bernabéu stadium, Madrid', es: 'Estadio Santiago Bernabéu, Madrid' },
      },
    ],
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
      { name: 'talk-gesture', cap: { en: 'Córdoba, 2025', es: 'Córdoba, 2025' }, alt: { en: 'Rafael explaining with his hands, close shot.', es: 'Rafael explicando con las manos, plano corto.' } },
      { name: 'talk-roundtable', cap: { en: 'Round table, Madrid, 2019', es: 'Mesa redonda, Madrid, 2019' }, alt: { en: 'Rafael on a stool at a round table, gesturing while he speaks, next to another speaker.', es: 'Rafael en un taburete en una mesa redonda, gesticulando mientras habla, junto a otra ponente.' } },
      { name: 'talk-interview', cap: { en: 'AULA fair, Madrid, 2020', es: 'Feria AULA, Madrid, 2020' }, alt: { en: 'Rafael being interviewed with a microphone at the Universidad Europea stand.', es: 'Rafael contestando a una entrevista con micrófono en el stand de la Universidad Europea.' } },
      { name: 'talk-hall', cap: { en: 'Córdoba, 2025', es: 'Córdoba, 2025' }, alt: { en: 'The theatre seen from the back row, with Rafael on stage.', es: 'El teatro visto desde la última fila, con Rafael en el escenario.' } },
      { name: 'talk-panel', cap: { en: 'Round table, Madrid, 2019', es: 'Mesa redonda, Madrid, 2019' }, alt: { en: 'The whole round table on stage: five speakers on stools and a robot at one side.', es: 'La mesa redonda entera en el escenario: cinco ponentes en taburetes y un robot a un lado.' } },
      { name: 'talk-prototypes', cap: { en: 'Córdoba, 2025', es: 'Córdoba, 2025' }, alt: { en: 'Rafael speaking next to a slide about his first prototypes.', es: 'Rafael hablando junto a una diapositiva sobre sus primeros prototipos.' } },
    ],
    credits: { en: 'Photos: Mª Teresa Ivars (2025), Universidad Europea (2019) and GacelaRT (2020)', es: 'Fotos: Mª Teresa Ivars (2025), Universidad Europea (2019) y GacelaRT (2020)' },
  },
  diagrams: {
    sprint: {
      steps: [
        { k: { en: 'Work items', es: 'Work items' }, v: { en: 'Azure DevOps data from the sprint', es: 'Datos del sprint en Azure DevOps' } },
        { k: { en: 'AI draft', es: 'Borrador de la IA' }, v: { en: 'Delivered, carried over, unplanned', es: 'Entregado, arrastrado, no planificado' } },
        { k: { en: 'My check', es: 'Mi revisión' }, v: { en: 'Figures and conclusions validated', es: 'Cifras y conclusiones validadas' } },
        { k: { en: 'Sprint review', es: 'Sprint review' }, v: { en: 'Team and stakeholders', es: 'Equipo y stakeholders' } },
      ],
      // Ejemplo de lo que sale. Los datos son INVENTADOS y la figura lo dice: no son de ningún cliente.
      example: {
        tag: { en: 'Example · invented data', es: 'Ejemplo · datos inventados' },
        title: { en: 'What comes out: where the sprint’s work went', es: 'Lo que sale: adónde fue el trabajo del sprint' },
        sub: { en: 'A two-week sprint with 40 story points in play', es: 'Un sprint de dos semanas con 40 puntos de historia en juego' },
        unit: { en: 'pts', es: 'pts' },
        parts: [
          { id: 'done', n: 26, name: { en: 'Delivered as planned', es: 'Entregado según lo planificado' } },
          { id: 'unplanned', n: 6, name: { en: 'Unplanned work that came in and was delivered', es: 'Trabajo no planificado que entró y se entregó' } },
          { id: 'carried', n: 8, name: { en: 'Carried over to the next sprint', es: 'Arrastrado al sprint siguiente' } },
        ],
        notesTitle: { en: 'What the draft flags for the review', es: 'Lo que el borrador señala para la review' },
        notes: {
          en: [
            'Unplanned work took 15% of the sprint: two production incidents. Proposal: reserve capacity for it in the next one.',
            'Two of the items carried over are waiting on another team’s API. To be raised in Scrum of Scrums.',
          ],
          es: [
            'El trabajo no planificado se llevó el 15 % del sprint: dos incidencias de producción. Propuesta: reservar capacidad para ello en el siguiente.',
            'Dos de los elementos arrastrados esperan a la API de otro equipo. Para llevarlo al Scrum of Scrums.',
          ],
        },
        check: { en: 'Before anyone sees it, I check each figure against the board by hand.', es: 'Antes de que lo vea nadie, compruebo cada cifra con el tablero, a mano.' },
      },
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
    en: 'The ones that matter most come first. Every document is here to be opened, and the Scrum Manager ones can also be checked against the issuer’s public register.',
    es: 'Los que más pesan van primero. Cada documento está aquí para abrirlo, y los de Scrum Manager se pueden comprobar además en el registro público del emisor.',
  },
  groups: [
    {
      id: 'main', main: true, name: { en: 'The main ones', es: 'Los principales' },
      items: [
        { img: 'scrum-master', name: 'Scrum Master', issuer: 'Scrum Manager · European Business Factory', date: { en: '18 Nov 2023', es: '18 nov 2023' }, kind: { en: 'Exam passed', es: 'Examen superado' }, verify: verify('655c821e396c33.34928355') },
        { img: 'product-owner', name: 'Product Owner', issuer: 'Scrum Manager · European Business Factory', date: { en: '16 Dec 2023', es: '16 dic 2023' }, kind: { en: 'Exam passed', es: 'Examen superado' }, verify: verify('65803733696a40.97431903') },
        { img: 'agile-project-management', name: { en: 'Advanced Programme in Agile Project Management', es: 'Programa Avanzado Agile Project Management' }, issuer: { en: 'Publicly funded training (SEPE) · 90 hours', es: 'Formación financiada por el SEPE · 90 horas' }, date: { en: 'Oct 2024', es: 'oct 2024' }, kind: { en: 'Programme', es: 'Programa' } },
        { img: null, name: 'Cisco Certified Support Technician (CCST) Cybersecurity', issuer: 'Cisco', date: { en: '2024', es: '2024' }, kind: { en: 'Certification', es: 'Certificación' } },
        { img: 'intro-cybersecurity', name: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', date: { en: '26 Nov 2024', es: '26 nov 2024' }, kind: { en: 'Course', es: 'Curso' } },
        { img: 'kanban-essentials', name: 'Kanban Essentials', issuer: 'Scrum Manager · European Business Factory', date: { en: '23 Sep 2023', es: '23 sep 2023' }, kind: { en: 'Course', es: 'Curso' }, verify: verify('6512b097283df2.88908069') },
      ],
    },
    {
      id: 'more', name: { en: 'More training', es: 'Más formación' },
      items: [
        { img: null, name: 'Agile Foundation', issuer: 'Scrum Manager', date: { en: '2023', es: '2023' }, kind: { en: 'Credential', es: 'Credencial' }, verify: site.scrumManager },
        { img: 'scrum-level', name: { en: 'Scrum Level course', es: 'Curso de Scrum Level' }, issuer: 'Scrum Manager · eLearning', date: { en: '3 Dec 2023', es: '3 dic 2023' }, kind: { en: 'Course', es: 'Curso' }, verify: verify('656d7452dde620.58491527') },
        { img: 'generacion-digital', name: { en: 'Generación Digital · Digital transformation', es: 'Generación Digital · Transformación digital' }, issuer: 'Escuela de Organización Industrial (EOI)', date: { en: '28 Oct 2024', es: '28 oct 2024' }, kind: { en: 'MOOC', es: 'MOOC' } },
        { img: 'challenge-ue', name: 'ChallengeUE', issuer: { en: 'Universidad Europea de Madrid · Think tank, public speaking and debate, personal leadership, mentoring', es: 'Universidad Europea de Madrid · Think tank, oratoria y debate, liderazgo personal, mentoría' }, date: { en: '20 May 2019', es: '20 may 2019' }, kind: { en: 'Programme', es: 'Programa' } },
        { img: 'activate-emprendimiento', name: { en: 'Entrepreneurship training', es: 'Formación en emprendimiento' }, issuer: 'Google Actívate', date: { en: 'Nov 2016', es: 'nov 2016' }, kind: { en: 'Course', es: 'Curso' } },
        { img: 'activate-estrategia-digital', name: { en: 'Digital strategy workshop', es: 'Taller de estrategia digital' }, issuer: 'Google Actívate', date: { en: 'Nov 2016', es: 'nov 2016' }, kind: { en: 'Workshop', es: 'Taller' } },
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
