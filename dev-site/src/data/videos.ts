import type { Locale } from '../i18n';

export interface Video {
  id: string;
  instagramCode: string;
  title: Record<Locale, string>;
  timecode: string;
  poster?: string;
  posterPos?: string;
  links: {
    instagram?: string;
    tiktok?: string;
  };
}

export const videos: Video[] = [
  {
    id: 'rec-001',
    instagramCode: 'Dgfgf5XJB22',
    title: {
      en: 'The Lycurgus Cup: nanotechnology in the Roman Empire?',
      es: 'Copa de Licurgo: ¿nanotecnología en el Imperio romano?',
    },
    timecode: '00:03:09',
    poster: '/videos/licurgo.jpg',
    posterPos: '50% 48%',
    links: {
      instagram: 'https://www.instagram.com/p/Dgfgf5XJB22/',
      tiktok: 'https://www.tiktok.com/@nanonautas.ciencia/video/7714926898958126357',
    },
  },
  {
    id: 'rec-002',
    instagramCode: 'DgsYWFYpOsW',
    title: {
      en: 'Meet Richard Feynman',
      es: 'Conoce a Richard Feynman',
    },
    timecode: '00:03:47',
    poster: '/videos/feynman.jpg',
    posterPos: '50% 50%',
    links: {
      instagram: 'https://www.instagram.com/p/DgsYWFYpOsW/',
      tiktok: 'https://www.tiktok.com/@nanonautas.ciencia/video/7716793674981543176',
    },
  },
  {
    id: 'rec-003',
    instagramCode: 'DgxiDMcxvQa',
    title: {
      en: 'Metamaterials',
      es: 'Metamateriales',
    },
    timecode: '00:03:27',
    poster: '/videos/metamateriales.png',
    posterPos: '50% 42%',
    links: {
      instagram: 'https://www.instagram.com/p/DgxiDMcxvQa/',
      tiktok: 'https://www.tiktok.com/@nanonautas.ciencia/video/7717684380382104840',
    },
  },
];
