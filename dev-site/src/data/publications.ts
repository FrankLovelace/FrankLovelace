import type { Locale } from '../i18n';
import type { ToneText } from '../i18n/en';

export interface Publication {
  id: string;
  status: 'in-progress' | 'preprint' | 'published';
  year: number;
  title: Record<Locale, string>;
  blurb: Record<Locale, ToneText>;
  venue?: string;
  links?: { doi?: string; arxiv?: string; pdf?: string };
}

export const publications: Publication[] = [
  {
    id: 'paper-2026',
    status: 'in-progress',
    year: 2026,
    title: {
      en: 'A Review on Fullerenes',
      es: 'Una revisión sobre fullerenos',
    },
    blurb: {
      en: {
        formal: 'Review covering the structure, symmetry, and crystallography of fullerenes.',
        casual:
          'Review on the structure, symmetry, and crystallography of fullerenes — growing like any good crystal: slowly and under controlled conditions.',
      },
      es: {
        formal: 'Revisión sobre la estructura, simetría y cristalografía de los fullerenos.',
        casual:
          'Revisión sobre la estructura, simetría y cristalografía de los fullerenos — creciendo como cualquier buen cristal: despacio y bajo condiciones controladas.',
      },
    },
  },
];
