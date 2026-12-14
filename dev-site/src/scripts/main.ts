import { initMode } from './theme';
import { initCursor } from './cursor';
import { initChips, initCifSlots, initVideoModal, loadCif, setCifsSpinning } from './interactions';
import { initJourney } from './zoom-journey';
import { initRuler } from './ruler';
import type { LatticeHandle } from './crystal-scene';

initMode();
initCursor();
initChips();
initCifSlots();
initVideoModal();

const isZoom = document.documentElement.dataset.journey === 'zoom';
const langLink = document.querySelector<HTMLAnchorElement>('[data-lang-link]');
const scenes = [...document.querySelectorAll('[data-scene]')];
const projectsLevel = scenes.findIndex((el) => el.classList.contains('projects'));
const latticeLevel = scenes.findIndex((el) => el.querySelector('[data-lattice]'));

let lattice: LatticeHandle | null = null;
let latticeLoading = false;
let currentLevel = 0;
let isMoving = false;

const cifsActive = () => !isMoving && currentLevel === projectsLevel;
const latticeActive = () => !isMoving && currentLevel >= latticeLevel - 1;

const syncRenderers = () => {
  setCifsSpinning(cifsActive());
  lattice?.setActive(latticeActive());
};

const runWhenIdle = (fn: () => void, delay = 300) => {
  const ric = window.requestIdleCallback as
    | ((cb: () => void, opts?: { timeout: number }) => number)
    | undefined;
  const run = () => {
    if (isMoving) {
      window.setTimeout(run, 180);
      return;
    }
    fn();
  };
  if (ric) ric(run, { timeout: delay + 1200 });
  else window.setTimeout(run, delay);
};

const ensureLattice = () => {
  if (lattice || latticeLoading) return;
  const el = document.querySelector<HTMLElement>('[data-lattice]');
  if (!el) return;
  latticeLoading = true;
  import('./crystal-scene')
    .then((m) => {
      lattice = m.mountLattice(el);
      lattice.setActive(latticeActive());
    })
    .catch(() => {
      latticeLoading = false;
    });
};

const preloadStaggered = () => {
  if (!isZoom) return;
  const slots = [...document.querySelectorAll<HTMLElement>('.cif-slot[data-cif]')];
  let idx = 0;
  const next = () => {
    if (idx < slots.length) {
      const slot = slots[idx++];
      loadCif(slot, false).finally(() => {
        syncRenderers();
        runWhenIdle(next, 240);
      });
      return;
    }
    runWhenIdle(ensureLattice, 240);
  };
  window.setTimeout(() => runWhenIdle(next, 400), 900);
};

const journey = initJourney({
  onLevel(level) {
    currentLevel = level;
    if (langLink) langLink.hash = level > 0 ? `#level-${level}` : '';
    if (level >= projectsLevel) {
      document.querySelectorAll<HTMLElement>('.cif-slot[data-cif]').forEach((slot) => {
        runWhenIdle(() => {
          loadCif(slot, cifsActive()).finally(syncRenderers);
        }, 120);
      });
    }
    if (level >= latticeLevel - 1) {
      runWhenIdle(ensureLattice, 120);
    }
    syncRenderers();
  },
  onMotion(moving) {
    isMoving = moving;
    syncRenderers();
  },
});

initRuler(journey);
preloadStaggered();
