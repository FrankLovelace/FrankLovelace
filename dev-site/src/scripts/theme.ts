const ROLL_STAGGER_MS = 28;
const ROLL_MS = 320;
const SWAP_MS = 110;

type Tone = 'formal' | 'casual';

export function initMode(): void {
  const toggle = document.querySelector<HTMLButtonElement>('.mode-toggle');
  if (!toggle) return;
  const label = toggle.querySelector<HTMLElement>('.mode-label');
  const nodes = [...document.querySelectorAll<HTMLElement>('[data-formal][data-casual]')];

  const text = (tone: Tone) =>
    tone === 'casual'
      ? toggle.dataset.labelCasual ?? 'casual'
      : toggle.dataset.labelFormal ?? 'formal';

  const fit = (s: string) => {
    if (label) label.style.width = `calc(${s.length} * (1ch + 0.08em))`;
  };

  let rollTimer = 0;
  let swapTimer = 0;

  const roll = (from: string, to: string) => {
    if (!label) return;
    clearTimeout(rollTimer);
    const n = Math.max(from.length, to.length);
    label.classList.remove('is-rolling');
    label.textContent = '';
    for (let i = 0; i < n; i++) {
      const col = document.createElement('span');
      col.className = 'flap';
      col.style.setProperty('--d', `${i * ROLL_STAGGER_MS}ms`);
      for (const ch of [from[i] ?? ' ', to[i] ?? ' ']) {
        const cell = document.createElement('span');
        cell.textContent = ch;
        col.appendChild(cell);
      }
      label.appendChild(col);
    }
    fit(to);
    void label.offsetWidth;
    label.classList.add('is-rolling');
    rollTimer = window.setTimeout(() => {
      label.classList.remove('is-rolling');
      label.textContent = to;
    }, n * ROLL_STAGGER_MS + ROLL_MS + 40);
  };

  const applyCopy = (tone: Tone, animate: boolean) => {
    clearTimeout(swapTimer);
    const write = () => {
      nodes.forEach((el) => {
        const next = tone === 'casual' ? el.dataset.casual : el.dataset.formal;
        if (next !== undefined) el.textContent = next;
        el.classList.remove('is-tone-swapping');
      });
      window.dispatchEvent(new CustomEvent('fl:tonechange', { detail: { tone } }));
    };

    if (!animate) {
      write();
      return;
    }

    nodes.forEach((el) => el.classList.add('is-tone-swapping'));
    swapTimer = window.setTimeout(write, SWAP_MS);
  };

  const apply = (tone: Tone, animate: boolean) => {
    const prev: Tone = document.documentElement.dataset.tone === 'casual' ? 'casual' : 'formal';
    document.documentElement.dataset.tone = tone;
    toggle.setAttribute('aria-pressed', String(tone === 'casual'));
    if (animate && prev !== tone) {
      roll(text(prev), text(tone));
    } else if (label) {
      label.textContent = text(tone);
      fit(text(tone));
    }
    applyCopy(tone, animate && prev !== tone);
    try {
      localStorage.setItem('fl-tone', tone);
    } catch {}
  };

  apply(document.documentElement.dataset.tone === 'casual' ? 'casual' : 'formal', false);
  toggle.addEventListener('click', () => {
    apply(document.documentElement.dataset.tone === 'casual' ? 'formal' : 'casual', true);
  });
}
