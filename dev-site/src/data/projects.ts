import type { Locale } from '../i18n';
import type { ToneText } from '../i18n/en';

export interface Project {
  id: string;
  kind: 'nano' | 'dev';
  title: string;
  desc: Record<Locale, ToneText>;
  tags: string[];
  github?: string;
  demo?: string;
  cif?: string;
}

export const projects: Project[] = [
  {
    id: 'nano-project-1',
    kind: 'nano',
    title: 'VAK Dashboard',
    desc: {
      en: {
        formal:
          'Classifies the bond between two elements as ionic, covalent, or metallic on the Van Arkel–Ketelaar triangle using the difference and mean of their electronegativities. Compiled to WebAssembly to run directly in the browser.',
        casual:
          'Pick two elements and see whether their bond lands in ionic, covalent, or metallic territory on the Van Arkel–Ketelaar triangle, calculated from their electronegativities. Compiled to WebAssembly so all the math runs fast right in your browser.',
      },
      es: {
        formal:
          'Clasifica el enlace entre dos elementos como iónico, covalente o metálico en el triángulo de Van Arkel–Ketelaar a partir de la diferencia y el promedio de sus electronegatividades. Compilado a WebAssembly para ejecutarse directo en el navegador.',
        casual:
          'Eliges dos elementos y ubica su enlace en el triángulo de Van Arkel–Ketelaar (iónico, covalente o metálico) según sus electronegatividades. Está compilado a WebAssembly para que todo el cálculo corra rápido directo en el navegador.',
      },
    },
    tags: ['van arkel–ketelaar', 'webassembly', 'crystallography'],
    github: 'https://github.com/FrankLovelace/EnlacesQuimicos',
    demo: 'https://enlacesquimicos.FrankLovelace.dev',
    cif: '/structures/nacl.cif',
  },
  {
    id: 'nano-project-2',
    kind: 'nano',
    title: 'BraggSpect',
    desc: {
      en: {
        formal:
          'Phase identification and structural refinement for X-ray diffraction (XRD) data. Combines a .NET 8 service and Python compute workers to condense the ~100 GB Crystallography Open Database (COD) into a compact local index for interactive Hanawalt search-match and Rietveld refinement on a single machine.',
        casual:
          'Tool for identifying crystal phases and refining structures from X-ray diffraction (XRD) data. A .NET 8 service and Python workers pack the ~100 GB Crystallography Open Database into a compact local index so Hanawalt search-match and Rietveld refinement run smoothly on a regular machine.',
      },
      es: {
        formal:
          'Identificación de fases y refinamiento estructural para datos de difracción de rayos X (DRX). Combina un servicio en .NET 8 con workers en Python para reducir la Crystallography Open Database (~100 GB) a un índice local compacto que permite búsqueda Hanawalt y refinamiento Rietveld interactivos en una sola máquina.',
        casual:
          'Herramienta para identificar fases cristalinas y refinar estructuras a partir de datos de difracción de rayos X (DRX). Entre .NET 8 y Python comprime los ~100 GB de la Crystallography Open Database en un índice local ligero para correr búsqueda Hanawalt y refinamiento Rietveld en una sola computadora.',
      },
    },
    tags: ['crystallography', 'cod', 'xrd', 'rietveld refinement', '.net 8', 'python'],
    github: 'https://github.com/FrankLovelace/BraggSpect',
    cif: '/structures/Silicon-Dioxide.cif',
  },
  {
    id: 'dev-arm64-cluster',
    kind: 'dev',
    title: 'ARM64 Container Cluster',
    desc: {
      en: {
        formal:
          'Containerized ARM64 (Ampere) infrastructure running a Velocity proxy, isolated PaperMC nodes, and MariaDB so a community could host without paid providers and keep operations simple. Runs on an internal Docker network behind Cloudflare Tunnels with no exposed ports, Java 21 Generational ZGC keeping GC pauses under 1 ms, and automated off-site backups via Rclone.',
        casual:
          'Built this ARM64 Docker stack so a community could keep its servers running without paying for hosting or wrestling with manual upkeep. Velocity, PaperMC nodes, and MariaDB stay isolated behind Cloudflare Tunnels with no open ports, Java 21 ZGC keeps GC pauses under 1 ms, and Rclone handles automatic backups.',
      },
      es: {
        formal:
          'Infraestructura en contenedores sobre ARM64 (Ampere) con proxy Velocity, nodos PaperMC aislados y MariaDB, diseñada para simplificar la operación de una comunidad sin costos de hosting. Opera en red interna tras Cloudflare Tunnels sin puertos expuestos, con Java 21 ZGC para pausas menores a 1 ms y respaldos automáticos con Rclone.',
        casual:
          'Armé este clúster en Docker sobre ARM64 para que una comunidad pudiera mantener sus servidores sin pagar hosting y con una administración simple. Velocity, PaperMC y MariaDB corren aislados tras Cloudflare Tunnels sin puertos abiertos, Java 21 ZGC mantiene las pausas bajo 1 ms y Rclone se encarga de los respaldos.',
      },
    },
    tags: ['docker', 'arm64', 'cloudflare', 'java 21', 'typescript'],
  },
  {
    id: 'dev-project-2',
    kind: 'dev',
    title: 'Data Science & Predictive Modeling',
    desc: {
      en: {
        formal:
          'End-to-end data mining study on online video performance covering ETL, imputation, and feature extraction. After Shapiro–Wilk rejected normality, Kruskal–Wallis (p < 0.001) identified Music as the top-performing category; modeling includes linear regression for engagement (R² = 0.66), KNN classification, and K-means clustering (k = 4).',
        casual:
          'Data-mining study digging into what drives online video performance, from cleaning raw timestamps to statistical testing and modeling. Since the data was not normal (Shapiro–Wilk), Kruskal–Wallis (p < 0.001) showed Music leading the pack, paired with linear regression (R² = 0.66), KNN classification, and K-means clustering (k = 4).',
      },
      es: {
        formal:
          'Estudio completo de minería de datos sobre el rendimiento de videos en línea, desde ETL y normalización hasta modelado. Tras descartar normalidad con Shapiro–Wilk, Kruskal–Wallis (p < 0.001) ubicó a Música en primer lugar; incluye regresión lineal de engagement (R² = 0.66), clasificación KNN y agrupamiento K-means (k = 4).',
        casual:
          'Proyecto de minería de datos para entender qué mueve el rendimiento de videos en línea, desde limpiar datos y fechas hasta probar modelos. Como la distribución no era normal (Shapiro–Wilk), Kruskal–Wallis (p < 0.001) puso a Música arriba; además incluye regresión lineal (R² = 0.66), clasificación KNN y clusters K-means (k = 4).',
      },
    },
    tags: ['python', 'pandas', 'scikit-learn', 'jupyter', 'statistics', 'seaborn'],
    github: 'https://github.com/FrankLovelace/Data-mining',
  },
];
