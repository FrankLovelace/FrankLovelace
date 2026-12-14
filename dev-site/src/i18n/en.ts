export interface ToneText {
  formal: string;
  casual: string;
}

export default {
  meta: {
    title: 'Frank Lovelace — Nanotechnology & Scientific Computing',
    description:
      'Portfolio of Frank Lovelace: software engineering, nanotechnology and scientific computing.',
  },
  nav: {
    levels: ['Naked eye', 'Optical', 'SEM', 'TEM', 'Diffraction'],
    skip: 'Skip to content',
  },
  hud: {
    magnification: 'MAG',
    mode: 'MODE',
    detector: 'DET',
  },
  ruler: {
    label: 'Page position',
    jump: 'Jump to',
  },
  chrome: {
    modeToggle: 'Switch writing tone',
    modeFormal: 'formal',
    modeCasual: 'casual',
    langSwitch: 'Cambiar a español',
    langLabel: 'ES',
  },
  hero: {
    name: 'Frank Lovelace',
    role: 'software development → nanotechnology & scientific computing',
    quote:
      'We are shaped by our material conditions and social context; the rest is luck and a pinch of sugar.',
    scrollHint: 'scroll to zoom in',
    focalLabel: 'about me',
  },
  about: {
    lensTag: 'optical microscope · ~400×',
    title: 'About me',
    p1: {
      formal:
        'I started in software development, building complete systems across interfaces, backend services, data pipelines, and deployment. Today I apply that background to nanotechnology and scientific computing.',
      casual:
        'I came up through software development—interfaces, servers, data pipelines, deployments, the whole stack. At some point I wanted to put those tools to work on nanotechnology and scientific computing.',
    },
    p2: {
      formal:
        'My main interest is crystallography and building computational tools for materials science, while staying open to other areas of nanoscience. I am currently working on my first paper, a review on fullerenes.',
      casual:
        'Right now most of my curiosity goes into crystallography and writing code to study materials, though I like branching into other areas of nanoscience too. I am also working on my first paper: a review on fullerenes.',
    },
    p3: {
      formal: 'Outside of research and code, I write fiction and practice martial arts.',
      casual: 'Away from the screen and the lab, I am writing a book and training martial arts.',
    },
    focalLabel: 'projects',
  },
  projects: {
    lensTag: 'scanning electron microscope · ~50,000×',
    title: 'Projects',
    subtitle: {
      formal:
        'Electron micrographs carry no color information, so from this magnification onward the page switches to grayscale.',
      casual: 'Electrons do not carry color, so from here on everything goes grayscale.',
    },
    filterAll: 'all',
    filterNano: 'nano',
    filterDev: 'dev',
    code: 'code',
    demo: 'live demo',
    structure: 'structure',
    focalLabel: 'recordings',
  },
  videos: {
    lensTag: 'in-situ TEM · ~500,000×',
    title: 'Recordings',
    subtitle: {
      formal: 'Short-form science communication videos on nanoscience.',
      casual: 'Short videos explaining nanoscience without putting anyone to sleep.',
    },
    watchOn: 'watch on',
    play: 'play video',
    close: 'close player',
    rec: 'REC',
    focalLabel: 'publications',
  },
  pubs: {
    lensTag: 'electron diffraction · ~10,000,000×',
    title: 'Publications',
    subtitle: {
      formal: 'Research writing and academic work.',
      casual: 'Papers in the works and academic writing.',
    },
    statusInProgress: 'in progress',
    statusPreprint: 'preprint',
    statusPublished: 'published',
    read: 'read',
  },
  worlds: {
    title: 'Outside science',
    blurb: {
      formal: 'Writing and personal projects beyond research.',
      casual: 'Everything else I make when I step away from science.',
    },
    artTitle: 'Art',
    artDesc: {
      formal: 'Characters, worldbuilding, and illustrations from my book.',
      casual: 'Characters, lore, and art from the book I am writing.',
    },
    personalTitle: 'Personal',
    personalDesc: {
      formal: 'Personal notes and essays.',
      casual: 'My blog — essays, notes, and whatever is on my mind.',
    },
    visit: 'visit',
  },
  contact: {
    title: 'Contact',
    blurb: {
      formal: 'Reach out directly through any of these profiles.',
      casual: 'If you want to talk science, code, or collaborate, message me on any of these.',
    },
  },
  footer: {
    line: 'Built with Astro, GSAP, Three.js and 3Dmol.js.',
  },
  lattice: {
    hint: 'drag to rotate the unit cell',
    fallback:
      'Face-centered cubic unit cell. The 3D view needs WebGL, which is disabled in this browser.',
  },
  cif: {
    load: 'load 3D structure',
    loading: 'building unit cell…',
  },
} as const;

type DeepStringify<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly DeepStringify<U>[]
    : T extends object
      ? { [K in keyof T]: DeepStringify<T[K]> }
      : T;

export type Dictionary = DeepStringify<typeof import('./en').default>;
