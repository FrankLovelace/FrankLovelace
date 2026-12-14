import type { Dictionary } from './en';

const es: Dictionary = {
  meta: {
    title: 'Frank Lovelace — Nanotecnología y Computación Científica',
    description:
      'Portafolio de Frank Lovelace: desarrollo de software, nanotecnología y computación científica.',
  },
  nav: {
    levels: ['A simple vista', 'Óptico', 'SEM', 'TEM', 'Difracción'],
    skip: 'Saltar al contenido',
  },
  hud: {
    magnification: 'AUM',
    mode: 'MODO',
    detector: 'DET',
  },
  ruler: {
    label: 'Posición en la página',
    jump: 'Ir a',
  },
  chrome: {
    modeToggle: 'Cambiar tono del texto',
    modeFormal: 'formal',
    modeCasual: 'casual',
    langSwitch: 'Switch to English',
    langLabel: 'EN',
  },
  hero: {
    name: 'Frank Lovelace',
    role: 'desarrollo de software → nanotecnología y computación científica',
    quote:
      'Nos moldean nuestras condiciones materiales y nuestro contexto social; el resto es suerte y una pizca de azúcar.',
    scrollHint: 'baja para hacer zoom',
    focalLabel: 'sobre mí',
  },
  about: {
    lensTag: 'microscopio óptico · ~400×',
    title: 'Sobre mí',
    p1: {
      formal:
        'Empecé en desarrollo de software construyendo sistemas completos: interfaces, backend, pipelines de datos y despliegue. Hoy aplico esa base en nanotecnología y computación científica.',
      casual:
        'Vengo de hacer software de todo tipo: interfaces, servidores, datos e infraestructura. Con el tiempo decidí usar esa misma caja de herramientas en nanotecnología y computación científica.',
    },
    p2: {
      formal:
        'Me enfoco principalmente en cristalografía y en herramientas computacionales para estudiar materiales, sin cerrarme a otras ramas de la nanociencia. Actualmente trabajo en mi primer artículo, una revisión sobre fullerenos.',
      casual:
        'Hoy lo que más me mueve es la cristalografía y programar cosas útiles para estudiar materiales, aunque sigo explorando otras áreas de la nanociencia. También estoy escribiendo mi primer artículo, una revisión sobre fullerenos.',
    },
    p3: {
      formal: 'Fuera del código y la investigación, escribo ficción y practico artes marciales.',
      casual: 'Cuando no estoy entre código o artículos, escribo un libro y entreno artes marciales.',
    },
    focalLabel: 'proyectos',
  },
  projects: {
    lensTag: 'microscopio electrónico de barrido · ~50,000×',
    title: 'Proyectos',
    subtitle: {
      formal:
        'En microscopía electrónica no hay información de color, así que a partir de este aumento la página cambia a escala de grises.',
      casual: 'Los electrones no ven color, así que de aquí en adelante todo va en escala de grises.',
    },
    filterAll: 'todo',
    filterNano: 'nano',
    filterDev: 'dev',
    code: 'código',
    demo: 'demo',
    structure: 'estructura',
    focalLabel: 'grabaciones',
  },
  videos: {
    lensTag: 'TEM in situ · ~500,000×',
    title: 'Grabaciones',
    subtitle: {
      formal: 'Videos cortos de divulgación sobre nanociencia.',
      casual: 'Videos cortos explicando nanociencia sin aburrir a nadie.',
    },
    watchOn: 'ver en',
    play: 'reproducir video',
    close: 'cerrar reproductor',
    rec: 'REC',
    focalLabel: 'publicaciones',
  },
  pubs: {
    lensTag: 'difracción de electrones · ~10,000,000×',
    title: 'Publicaciones',
    subtitle: {
      formal: 'Artículos y trabajo académico.',
      casual: 'Artículos en camino y escritura académica.',
    },
    statusInProgress: 'en curso',
    statusPreprint: 'preprint',
    statusPublished: 'publicado',
    read: 'leer',
  },
  worlds: {
    title: 'Fuera de la ciencia',
    blurb: {
      formal: 'Escritura y proyectos personales más allá de la investigación.',
      casual: 'Otras cosas que hago cuando salgo un rato de la ciencia.',
    },
    artTitle: 'Arte',
    artDesc: {
      formal: 'Personajes, historia e ilustraciones del mundo de mi libro.',
      casual: 'Personajes, lore y arte del libro que estoy escribiendo.',
    },
    personalTitle: 'Personal',
    personalDesc: {
      formal: 'Notas y ensayos personales.',
      casual: 'Mi blog personal: notas, ensayos y lo que traiga en la cabeza.',
    },
    visit: 'visitar',
  },
  contact: {
    title: 'Contacto',
    blurb: {
      formal: 'Puedes contactarme directamente en cualquiera de estos perfiles.',
      casual: 'Si quieres platicar de ciencia, código o colaborar en algo, escríbeme por aquí.',
    },
  },
  footer: {
    line: 'Hecho con Astro, GSAP, Three.js y 3Dmol.js.',
  },
  lattice: {
    hint: 'arrastra para rotar la celda unitaria',
    fallback:
      'Celda unitaria cúbica centrada en las caras. La vista 3D requiere WebGL, que está desactivado en este navegador.',
  },
  cif: {
    load: 'cargar estructura 3D',
    loading: 'construyendo la celda unitaria…',
  },
};

export default es;
