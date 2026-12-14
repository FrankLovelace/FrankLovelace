import type { Locale } from '../i18n';

export interface Video {
  id: string;
  tiktokId: string;
  title: Record<Locale, string>;
  timecode: string;
  poster?: string;
  links: {
    instagram?: string;
    tiktok?: string;
  };
}

export const videos: Video[] = [
  {
    id: 'rec-001',
    tiktokId: '7714926898958126357',
    title: {
      en: 'The Lycurgus Cup: nanotechnology in the Roman Empire?',
      es: 'Copa de Licurgo: ¿nanotecnología en el Imperio romano?',
    },
    timecode: '00:03:09',
    links: {
      instagram: 'https://www.instagram.com/p/Dgfgf5XJB22/',
      tiktok: 'https://www.tiktok.com/@nanonautas.ciencia/video/7714926898958126357',
    },
  },
  {
    id: 'rec-002',
    tiktokId: '7716793674981543176',
    title: {
      en: 'Meet Richard Feynman',
      es: 'Conoce a Richard Feynman',
    },
    timecode: '00:03:47',
    links: {
      instagram: 'https://www.instagram.com/p/DgsYWFYpOsW/',
      tiktok: 'https://www.tiktok.com/@nanonautas.ciencia/video/7716793674981543176',
    },
  },
  {
    id: 'rec-003',
    tiktokId: '7717684380382104840',
    title: {
      en: 'Metamaterials',
      es: 'Metamateriales',
    },
    timecode: '00:03:27',
    links: {
      instagram: 'https://www.instagram.com/p/DgxiDMcxvQa/',
      tiktok: 'https://www.tiktok.com/@nanonautas.ciencia/video/7717684380382104840',
    },
  },
];
