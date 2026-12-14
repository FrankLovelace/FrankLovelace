import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drawDiffraction } from './diffraction';

gsap.registerPlugin(ScrollTrigger);

const ZMAX = 7.5;
const LN_ZMAX = Math.log(ZMAX);
const SEG_VH = 110;
const DWELL = 0.2;
const REF_PX = 130;
const REF_METERS = 0.1;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

interface SceneInfo {
  el: HTMLElement;
  inner: HTMLElement | null;
  ring: HTMLElement | null;
  mag: number;
  zone: 'light' | 'gray';
  fx: number;
  fy: number;
  r0: number;
}

export interface JourneyNav {
  anchors(): number[];
}

interface JourneyOptions {
  onLevel?: (level: number) => void;
  onMotion?: (moving: boolean) => void;
}

interface HudRefs {
  mag: HTMLElement | null;
  bar: HTMLElement | null;
  barTrack: HTMLElement | null;
  coords: HTMLElement | null;
  lens: HTMLElement | null;
  links: HTMLAnchorElement[];
}

function formatMetric(meters: number): string {
  let value: number;
  let unit: string;
  if (meters >= 1e-2) [value, unit] = [meters * 1e2, 'cm'];
  else if (meters >= 1e-3) [value, unit] = [meters * 1e3, 'mm'];
  else if (meters >= 1e-6) [value, unit] = [meters * 1e6, 'µm'];
  else if (meters >= 1e-9) [value, unit] = [meters * 1e9, 'nm'];
  else [value, unit] = [meters * 1e10, 'Å'];
  return `${Number(value.toPrecision(2))} ${unit}`;
}

function computeScaleBar(mag: number): { label: string; px: number } {
  const metersPerPx = REF_METERS / (REF_PX * mag);
  const targetMeters = 115 * metersPerPx;
  const exp = Math.floor(Math.log10(targetMeters));
  const pow = Math.pow(10, exp);
  const mant = targetMeters / pow;
  const nice = mant < 1.5 ? 1 : mant < 3.5 ? 2 : mant < 7.5 ? 5 : 10;
  const barMeters = nice * pow;
  const px = clamp(barMeters / metersPerPx, 58, 190);
  return { label: formatMetric(barMeters), px };
}

function formatStageCoords(dxPx: number, dyPx: number, mag: number): string {
  const metersPerPx = REF_METERS / (REF_PX * mag);
  const field = REF_METERS / mag;
  let mult: number;
  let unit: string;
  let digits: number;
  if (field >= 1e-2) [mult, unit, digits] = [1e2, 'cm', 1];
  else if (field >= 1e-3) [mult, unit, digits] = [1e3, 'mm', 1];
  else if (field >= 1e-6) [mult, unit, digits] = [1e6, 'µm', field < 1e-5 ? 1 : 0];
  else if (field >= 1e-9) [mult, unit, digits] = [1e9, 'nm', field < 1e-8 ? 1 : 0];
  else [mult, unit, digits] = [1e10, 'Å', 1];

  const fmt = (m: number) => {
    const v = m * mult;
    const abs = Math.abs(v).toFixed(digits);
    return `${v < -1e-9 ? '−' : '+'}${abs}`;
  };
  return `X ${fmt(dxPx * metersPerPx)} ${unit} · Y ${fmt(dyPx * metersPerPx)} ${unit}`;
}

export function initJourney(opts: JourneyOptions = {}): JourneyNav | null {
  const html = document.documentElement;
  const root = document.querySelector<HTMLElement>('[data-journey-root]');
  if (!root) return null;

  const sceneEls = [...root.querySelectorAll<HTMLElement>('[data-scene]')];
  if (sceneEls.length < 2) return null;

  const hud: HudRefs = {
    mag: document.querySelector<HTMLElement>('[data-mag-readout]'),
    bar: document.querySelector<HTMLElement>('[data-bar-label]'),
    barTrack: document.querySelector<HTMLElement>('[data-bar-track]'),
    coords: document.querySelector<HTMLElement>('[data-coords-label]'),
    lens: document.querySelector<HTMLElement>('[data-lens-label]'),
    links: [...document.querySelectorAll<HTMLAnchorElement>('[data-level-link]')],
  };
  const lensNames = hud.links.map((a) => a.querySelector('.label')?.textContent ?? '');
  const lang = html.lang || 'en';

  const compactFmt = new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 0 });
  const plainFmt = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 });

  const formatMag = (mag: number) =>
    (mag >= 10000 ? compactFmt.format(Math.round(mag)) : plainFmt.format(Math.round(mag))) + '×';

  let currentMag = 1;
  let lastLevel = -1;
  let ptrX = innerWidth / 2;
  let ptrY = innerHeight / 2;
  let lastBarLabel = '';
  let lastBarWidth = '';
  let lastMagText = '';
  let lastZone = '';

  const updateCoords = () => {
    if (!hud.coords) return;
    hud.coords.textContent = formatStageCoords(
      ptrX - innerWidth / 2,
      -(ptrY - innerHeight / 2),
      currentMag,
    );
  };

  const finePointer = matchMedia('(pointer: fine) and (hover: hover)').matches;
  if (finePointer) {
    addEventListener(
      'pointermove',
      (e) => {
        ptrX = e.clientX;
        ptrY = e.clientY;
        updateCoords();
      },
      { passive: true },
    );
  }

  const setLevelUi = (level: number, mag: number, grayness: number) => {
    currentMag = mag;
    const magText = formatMag(mag);
    if (hud.mag && magText !== lastMagText) {
      lastMagText = magText;
      hud.mag.textContent = magText;
    }
    const bar = computeScaleBar(mag);
    if (hud.bar && bar.label !== lastBarLabel) {
      lastBarLabel = bar.label;
      hud.bar.textContent = bar.label;
    }
    const barW = `${bar.px.toFixed(1)}px`;
    if (hud.barTrack && barW !== lastBarWidth) {
      lastBarWidth = barW;
      hud.barTrack.style.width = barW;
    }
    if (finePointer) updateCoords();
    if (hud.lens) hud.lens.textContent = lensNames[level] ?? '';
    html.style.setProperty('--grayness', grayness.toFixed(4));
    const zone = grayness > 0.5 ? 'gray' : 'light';
    if (zone !== lastZone) {
      lastZone = zone;
      html.dataset.zone = zone;
    }
    if (level !== lastLevel) {
      lastLevel = level;
      hud.links.forEach((a, i) =>
        i === level ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
      );
      opts.onLevel?.(level);
    }
  };

  return html.dataset.journey === 'zoom'
    ? initZoom(root, sceneEls, setLevelUi, hud, lensNames, finePointer, opts.onMotion)
    : initStatic(sceneEls, setLevelUi);
}

function initStatic(
  sceneEls: HTMLElement[],
  setLevelUi: (level: number, mag: number, grayness: number) => void,
): JourneyNav {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('in-view');
        const level = Number(el.dataset.level ?? 0);
        const mag = Number(el.dataset.mag ?? 1);
        setLevelUi(level, mag, el.dataset.zone === 'gray' ? 1 : 0);
      });
    },
    { rootMargin: '-35% 0px -35% 0px', threshold: 0 },
  );
  sceneEls.forEach((el) => io.observe(el));

  return {
    anchors: () => sceneEls.map((el) => el.getBoundingClientRect().top + scrollY),
  };
}

function initZoom(
  root: HTMLElement,
  sceneEls: HTMLElement[],
  setLevelUi: (level: number, mag: number, grayness: number) => void,
  hud: HudRefs,
  lensNames: string[],
  finePointer: boolean,
  onMotion?: (moving: boolean) => void,
): JourneyNav {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const canvas = root.querySelector<HTMLCanvasElement>('[data-depth]');
  const sampleEl = root.querySelector<HTMLElement>('.sample');

  const scenes: SceneInfo[] = sceneEls.map((el) => ({
    el,
    inner: el.querySelector<HTMLElement>('.scene__inner'),
    ring: el.querySelector<HTMLElement>('.focal__ring'),
    mag: Number(el.dataset.mag ?? 1),
    zone: el.dataset.zone === 'gray' ? 'gray' : 'light',
    fx: 0,
    fy: 0,
    r0: 13,
  }));
  const N = scenes.length;

  track.style.height = `calc(100vh + ${(N - 1) * SEG_VH}vh)`;

  let W = innerWidth;
  let H = innerHeight;

  const measure = () => {
    const stageRect = stage.getBoundingClientRect();
    W = stageRect.width;
    H = stageRect.height;
    scenes.forEach((scene) => {
      scene.el.style.transform = '';
      scene.el.style.clipPath = '';
      scene.el.style.opacity = '';
      scene.el.style.visibility = '';
      scene.el.style.pointerEvents = '';
      if (scene.inner) {
        scene.inner.style.scale = '';
        const h = scene.inner.offsetHeight;
        const avail = H * 0.84;
        if (h > avail) scene.inner.style.scale = String(avail / h);
      }
      if (scene.ring) {
        const r = scene.ring.getBoundingClientRect();
        scene.fx = r.left + r.width / 2 - stageRect.left;
        scene.fy = r.top + r.height / 2 - stageRect.top;
        scene.r0 = Math.max(r.width / 2, 8);
      } else {
        scene.fx = W / 2;
        scene.fy = H / 2;
      }
    });
  };

  const ctx = canvas?.getContext('2d') ?? null;

  const view = {
    T: 0,
    grayness: 0,
    p: 0,
    fx: W / 2,
    fy: H / 2,
    apertureR: 0,
    dirty: true,
  };
  const pan = { x: 0, y: 0, tx: 0, ty: 0 };
  const focus = { x: W / 2, y: H / 2 };

  if (finePointer) {
    addEventListener(
      'pointermove',
      (e) => {
        const nx = W > 0 ? (e.clientX - W / 2) / (W / 2) : 0;
        const ny = H > 0 ? (e.clientY - H / 2) / (H / 2) : 0;
        pan.tx = clamp(-nx * 14, -14, 14);
        pan.ty = clamp(-ny * 10, -10, 10);
        view.dirty = true;
      },
      { passive: true },
    );
  }

  const drawGrid = (
    c: CanvasRenderingContext2D,
    ox: number,
    oy: number,
    step: number,
    alpha: number,
    rgb: string,
  ) => {
    if (alpha <= 0.002 || step < 8) return;
    c.beginPath();
    const startX = ox - Math.ceil(ox / step) * step;
    const startY = oy - Math.ceil(oy / step) * step;
    for (let x = startX; x <= W; x += step) {
      c.moveTo(x, 0);
      c.lineTo(x, H);
    }
    for (let y = startY; y <= H; y += step) {
      c.moveTo(0, y);
      c.lineTo(W, y);
    }
    c.lineWidth = 0.75;
    c.strokeStyle = `rgba(${rgb}, ${alpha})`;
    c.stroke();
  };

  const drawDepth = (energy: number) => {
    if (!ctx || !canvas) return;
    const { T, grayness, p, apertureR } = view;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const cw = Math.round(W * dpr);
    const ch = Math.round(H * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const gx = W / 2 + pan.x;
    const gy = H / 2 + pan.y;
    const fx = focus.x + pan.x * 0.35;
    const fy = focus.y + pan.y * 0.35;

    const casual = document.documentElement.dataset.tone === 'casual';
    const lr = casual ? 91 : 29;
    const lg = casual ? 63 : 78;
    const lb = casual ? 214 : 216;
    const r = Math.round(lerp(lr, 196, grayness));
    const g = Math.round(lerp(lg, 202, grayness));
    const b = Math.round(lerp(lb, 214, grayness));
    const rgb = `${r}, ${g}, ${b}`;

    const SUB = 4;
    const octave = T * 1.5;
    const frac = octave - Math.floor(octave);
    const majorStep = 64 * Math.pow(SUB, frac);
    const minorStep = majorStep / SUB;

    const gridAlpha = (0.04 + 0.11 * energy) * (1 - 0.15 * grayness);
    drawGrid(ctx, gx, gy, minorStep, gridAlpha * 0.55 * smooth(frac), rgb);
    drawGrid(ctx, gx, gy, majorStep, gridAlpha * (1 - 0.4 * frac), rgb);

    const reticleAlpha = 0.055 + 0.22 * energy;
    const maxR = Math.hypot(W, H) * 0.55;
    for (const baseR of [36, 144]) {
      const rad = baseR * Math.pow(SUB, frac);
      if (rad > maxR) continue;
      const ringFade = clamp(1 - rad / maxR, 0, 1);
      ctx.beginPath();
      ctx.arc(gx, gy, rad, 0, Math.PI * 2);
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = `rgba(${rgb}, ${reticleAlpha * ringFade * (0.4 + 0.6 * energy)})`;
      ctx.stroke();
    }

    if (p > 0.01 && p < 0.96 && apertureR > 4 && apertureR < Math.hypot(W, H) * 0.6) {
      const rimAlpha = Math.sin(p * Math.PI) * (0.28 + 0.32 * energy);
      ctx.beginPath();
      ctx.arc(view.fx, view.fy, apertureR, 0, Math.PI * 2);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = `rgba(${rgb}, ${rimAlpha})`;
      ctx.stroke();
    }

    if (energy > 0.006) {
      const axisLen = Math.min(W, H) * 0.42;
      ctx.beginPath();
      ctx.moveTo(gx - axisLen, gy);
      ctx.lineTo(gx + axisLen, gy);
      ctx.moveTo(gx, gy - axisLen);
      ctx.lineTo(gx, gy + axisLen);
      for (let d = minorStep; d <= axisLen; d += minorStep) {
        const isMajor = Math.abs(d % majorStep) < 1 || Math.abs((d % majorStep) - majorStep) < 1;
        const tick = isMajor ? 5 : 2.5;
        ctx.moveTo(gx + d, gy - tick);
        ctx.lineTo(gx + d, gy + tick);
        ctx.moveTo(gx - d, gy - tick);
        ctx.lineTo(gx - d, gy + tick);
        ctx.moveTo(gx - tick, gy + d);
        ctx.lineTo(gx + tick, gy + d);
        ctx.moveTo(gx - tick, gy - d);
        ctx.lineTo(gx + tick, gy - d);
      }
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = `rgba(${rgb}, ${0.2 * energy})`;
      ctx.stroke();

      const innerV = Math.min(W, H) * 0.36;
      const outerV = Math.hypot(W, H) * 0.58;
      const vig = ctx.createRadialGradient(gx, gy, innerV, gx, gy, outerV);
      const vr = Math.round(lerp(15, 4, grayness));
      const vg = Math.round(lerp(23, 5, grayness));
      const vb = Math.round(lerp(42, 8, grayness));
      const vAlpha = energy * lerp(0.16, 0.44, grayness);
      vig.addColorStop(0, `rgba(${vr}, ${vg}, ${vb}, 0)`);
      vig.addColorStop(1, `rgba(${vr}, ${vg}, ${vb}, ${vAlpha})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    drawDiffraction({ ctx, W, H, cx: fx, cy: fy, energy, grayness, p, T });
  };

  const apply = (T: number) => {
    const seg = clamp(Math.floor(T), 0, N - 2);
    const t = T - seg;
    const p = clamp((t - DWELL) / (1 - DWELL), 0, 1);

    scenes.forEach((scene, i) => {
      const active = i === seg || i === seg + 1;
      scene.el.classList.toggle('is-active', active);
      if (!active) {
        scene.el.style.transform = '';
        scene.el.style.clipPath = '';
        scene.el.style.opacity = '';
        scene.el.style.zIndex = '';
        scene.el.style.visibility = '';
        scene.el.style.pointerEvents = '';
      }
    });

    const cur = scenes[seg];
    const next = scenes[seg + 1];
    const Z = Math.exp(p * LN_ZMAX);
    const drift = smooth(p);
    const Fx = lerp(cur.fx, W / 2, drift);
    const Fy = lerp(cur.fy, H / 2, drift);

    const outT = clamp((p - 0.06) / 0.7, 0, 1);
    const fade = 1 - smooth(outT);
    const EPS = 0.001;
    if (fade <= 0.004) {
      cur.el.style.visibility = 'hidden';
      cur.el.style.opacity = '0';
      cur.el.style.pointerEvents = 'none';
    } else {
      cur.el.style.visibility = '';
      cur.el.style.opacity = String(fade);
      cur.el.style.clipPath = 'none';
      cur.el.style.pointerEvents = p > 0.25 ? 'none' : '';
      if (p <= EPS) {
        cur.el.style.transform = '';
        cur.el.style.transformOrigin = '';
      } else {
        cur.el.style.transformOrigin = `${cur.fx}px ${cur.fy}px`;
        cur.el.style.transform = `translate3d(${Fx - cur.fx}px, ${Fy - cur.fy}px, 0) scale(${Z})`;
      }
    }
    cur.el.style.zIndex = '1';

    const s = Z / ZMAX;
    const cover = Math.hypot(W, H) * 0.62;
    const capR = Math.min(W, H) * 0.485;
    const rLocal =
      p < 0.84
        ? lerp(cur.r0 * ZMAX, capR, smooth(p / 0.84))
        : lerp(capR, cover * 1.25, smooth((p - 0.84) / 0.16));

    if (p <= EPS) {
      next.el.style.visibility = '';
      next.el.style.opacity = '0';
      next.el.style.pointerEvents = 'none';
      next.el.style.transformOrigin = '50% 50%';
      next.el.style.transform = `translate3d(${Fx - W / 2}px, ${Fy - H / 2}px, 0) scale(${s})`;
      next.el.style.clipPath = `circle(${rLocal}px at 50% 50%)`;
    } else if (p >= 1 - EPS) {
      next.el.style.visibility = '';
      next.el.style.opacity = '1';
      next.el.style.pointerEvents = '';
      next.el.style.transform = '';
      next.el.style.transformOrigin = '';
      next.el.style.clipPath = 'none';
    } else {
      next.el.style.visibility = '';
      next.el.style.opacity = String(clamp(p / 0.1, 0, 1));
      next.el.style.pointerEvents = p < 0.75 ? 'none' : '';
      next.el.style.transformOrigin = '50% 50%';
      next.el.style.transform = `translate3d(${Fx - W / 2}px, ${Fy - H / 2}px, 0) scale(${s})`;
      next.el.style.clipPath = p > 0.96 ? 'none' : `circle(${rLocal}px at 50% 50%)`;
    }
    next.el.style.zIndex = '2';

    const graySeg = scenes.findIndex((sc) => sc.zone === 'gray') - 1;
    const grayness = seg < graySeg ? 0 : seg === graySeg ? p : 1;

    const mag = Math.exp(lerp(Math.log(cur.mag), Math.log(next.mag), p));
    const level = Math.round(T);
    setLevelUi(level, mag, grayness);
    if (hud.lens) hud.lens.textContent = lensNames[p > 0.5 ? seg + 1 : seg] ?? '';

    Object.assign(view, {
      T,
      grayness,
      p,
      fx: Fx,
      fy: Fy,
      apertureR: rLocal * s,
      dirty: true,
    });
  };

  let energy = 0;
  let lastT = 0;
  let wasMoving = false;
  gsap.ticker.add((_time, deltaMs) => {
    const dt = clamp((deltaMs || 16) / 1000, 0.008, 0.05);
    const speed = Math.abs(view.T - lastT) / dt;
    lastT = view.T;
    const target = clamp(speed / 0.85, 0, 1);
    energy += (target - energy) * (1 - Math.exp(-(target > energy ? 8 : 3.2) * dt));
    if (energy < 0.002) energy = 0;

    const moving = energy > 0.08;
    if (moving !== wasMoving) {
      wasMoving = moving;
      onMotion?.(moving);
    }

    const ease = 1 - Math.exp(-9 * dt);
    const fdx = view.fx - focus.x;
    const fdy = view.fy - focus.y;
    const focusMoving = Math.abs(fdx) > 0.1 || Math.abs(fdy) > 0.1;
    if (focusMoving) {
      focus.x += fdx * ease;
      focus.y += fdy * ease;
    }

    const dx = pan.tx - pan.x;
    const dy = pan.ty - pan.y;
    const panMoving = Math.abs(dx) > 0.04 || Math.abs(dy) > 0.04;
    if (panMoving) {
      pan.x += dx * ease;
      pan.y += dy * ease;
      if (sampleEl) {
        sampleEl.style.setProperty('--stage-x', `${(pan.x * 0.7).toFixed(2)}px`);
        sampleEl.style.setProperty('--stage-y', `${(pan.y * 0.7).toFixed(2)}px`);
      }
    }

    if (!view.dirty && energy === 0 && !panMoving && !focusMoving) return;
    view.dirty = energy > 0 || panMoving || focusMoving;
    drawDepth(energy);
  });

  measure();
  focus.x = scenes[0].fx;
  focus.y = scenes[0].fy;

  const trigger = ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => apply(self.progress * (N - 1)),
    onRefresh: (self) => {
      measure();
      apply(self.progress * (N - 1));
    },
  });

  apply(0);
  document.fonts?.ready.then(() => {
    if (scrollY === 0) {
      measure();
      apply(trigger.progress * (N - 1));
    }
  });

  const hashLevel = location.hash.match(/^#level-(\d+)$/)?.[1];
  if (hashLevel) {
    requestAnimationFrame(() => {
      const trackTop = track.getBoundingClientRect().top + scrollY;
      const segPx = (track.offsetHeight - innerHeight) / (N - 1);
      scrollTo({
        top: trackTop + segPx * Math.min(Number(hashLevel), N - 1),
        behavior: 'instant',
      });
    });
  }

  let resizeTimer: ReturnType<typeof setTimeout> | undefined;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
  });

  window.addEventListener('fl:tonechange', () => {
    view.dirty = true;
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });

  const levelTop = (level: number) => {
    const trackTop = track.getBoundingClientRect().top + scrollY;
    const segPx = (track.offsetHeight - innerHeight) / (N - 1);
    return trackTop + segPx * level;
  };
  const scrollToLevel = (level: number) => scrollTo({ top: levelTop(level), behavior: 'smooth' });
  hud.links.forEach((a, i) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToLevel(i);
    }),
  );
  sceneEls.forEach((el, i) =>
    el.querySelectorAll<HTMLButtonElement>('[data-focal]').forEach((btn) =>
      btn.addEventListener('click', () => scrollToLevel(Math.min(i + 1, N - 1))),
    ),
  );

  return {
    anchors: () => scenes.map((_, i) => levelTop(i)),
  };
}
