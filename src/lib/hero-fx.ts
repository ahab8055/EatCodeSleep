/**
 * Home hero effects: headline redrawn as dots that scatter from the cursor,
 * a glossy three.js blob (hero-blob.ts) and smoke that drifts toward the pointer (hero-smoke.ts).
 * The real <h1> text stays in the DOM (SEO, a11y, no-JS fallback); it only goes
 * transparent once the dot canvas has drawn.
 */

import { initSmoke } from './hero-smoke';

const REPEL_RADIUS = 90;

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  red: boolean;
}

export function initHeroFx(root: HTMLElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: -9999, y: -9999, nx: 0, ny: 0 };

  root.addEventListener('pointermove', (e) => {
    const r = root.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.nx = (pointer.x / r.width) * 2 - 1;
    pointer.ny = (pointer.y / r.height) * 2 - 1;
  });
  root.addEventListener('pointerleave', () => {
    pointer.x = pointer.y = -9999;
  });

  const dots = initDots(root, pointer, reduced);
  const smokeCanvas = root.querySelector<HTMLCanvasElement>('[data-hero-smoke]');
  const smoke = smokeCanvas ? initSmoke(smokeCanvas, pointer) : null;
  let blob: { draw: (t: number) => void } | null = null;
  const blobCanvas = root.querySelector<HTMLCanvasElement>('[data-hero-blob]');
  // three.js is heavy: load it only where the blob is shown (md+), after first paint, and only with a real GPU.
  if (blobCanvas && blobCanvas.offsetWidth && hasFastWebGL()) {
    import('./hero-blob')
      .then(({ initBlob }) => {
        blob = initBlob(blobCanvas, pointer, root);
        blob.draw(0);
      })
      .catch(() => {}); // no WebGL: the glows alone still look fine
  }

  // Only burn frames while the hero is on screen.
  let visible = true;
  let frame = 0;
  const loop = (time: number) => {
    dots?.step();
    smoke?.draw(reduced ? 0 : time / 1000);
    blob?.draw(reduced ? 0 : time / 1000);
    // Reduced motion: keep ticking only until the blob has loaded and drawn once.
    frame = visible && (!reduced || !blob) ? requestAnimationFrame(loop) : 0;
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(loop);
  }).observe(root);
  frame = requestAnimationFrame(loop);
}

/** False on software-only WebGL (no GPU), where the shaders would stall the main thread. */
function hasFastWebGL() {
  const gl = document
    .createElement('canvas')
    .getContext('webgl', { failIfMajorPerformanceCaveat: true });
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
}

function initDots(root: HTMLElement, pointer: { x: number; y: number }, reduced: boolean) {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-hero-dots]');
  const heading = root.querySelector<HTMLElement>('h1');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !heading || !ctx) return null;

  let dots: Dot[] = [];
  let size = 2;
  const dpr = Math.min(devicePixelRatio || 1, 2);

  const build = () => {
    // Hides the DOM text and cancels its rise animation, whose transforms would skew the measurement.
    heading.dataset.dots = 'ready';
    const box = root.getBoundingClientRect();
    canvas.width = box.width * dpr;
    canvas.height = box.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Paint the heading's text nodes, exactly where the browser laid them out, onto a mask.
    const mask = document.createElement('canvas');
    mask.width = Math.ceil(box.width);
    mask.height = Math.ceil(box.height);
    const m = mask.getContext('2d', { willReadFrequently: true })!;
    m.textBaseline = 'alphabetic';
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const fontSize = parseFloat(getComputedStyle(heading).fontSize);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const content = node.textContent ?? '';
      const style = getComputedStyle(node.parentElement!);
      m.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      // Canvas only takes keywords; the hero heading is either normal (100%) or expanded (125%) width.
      m.fontStretch = parseFloat(style.fontStretch) > 110 ? 'expanded' : 'normal';
      m.letterSpacing = style.letterSpacing;
      // Red channel marks accent words so each dot knows its colour.
      m.fillStyle = node.parentElement!.closest('[data-accent]') ? '#f00' : '#fff';
      // Place word by word, so lines the browser wrapped (small screens) land where it put them.
      for (const word of content.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const rect = range.getBoundingClientRect();
        if (!rect.width) continue;
        const text = word[0].toUpperCase();
        const baseline = rect.bottom - box.top - m.measureText(text).fontBoundingBoxDescent;
        m.fillText(text, rect.left - box.left, baseline);
      }
    }

    // Sample the mask on a grid; dot pitch scales with the type.
    const gap = Math.max(2, Math.round(fontSize / 30));
    size = Math.max(0.8, gap * 0.42); // dot radius: larger dots so letters read near-solid
    const { data } = m.getImageData(0, 0, mask.width, mask.height);
    const first = dots.length === 0;
    const next: Dot[] = [];
    for (let y = 0; y < mask.height; y += gap) {
      for (let x = 0; x < mask.width; x += gap) {
        const i = (y * mask.width + x) * 4;
        if (data[i + 3] < 128) continue;
        next.push({
          // First build: fly in from a scatter; rebuilds (resize) snap straight into place.
          x: first ? x + (Math.random() - 0.5) * 400 : x,
          y: first ? y + (Math.random() - 0.5) * 300 : y,
          vx: 0,
          vy: 0,
          tx: x,
          ty: y,
          red: data[i + 1] < 128,
        });
      }
    }
    dots = next;
    if (reduced) dots.forEach((d) => ((d.x = d.tx), (d.y = d.ty)));
    draw();
  };

  // In motion, squares (rect) are several times cheaper than arcs and look the same at this size;
  // the settled frame is drawn with round dots.
  const vars = getComputedStyle(document.documentElement);
  const colours = [
    [false, vars.getPropertyValue('--text').trim()],
    [true, vars.getPropertyValue('--primary').trim()],
  ] as const;
  const draw = (moving = false) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const [red, colour] of colours) {
      ctx.fillStyle = colour;
      ctx.beginPath();
      for (const d of dots) {
        if (d.red !== red) continue;
        if (moving) {
          ctx.rect(d.x - size, d.y - size, size * 2, size * 2);
        } else {
          ctx.moveTo(d.x + size, d.y);
          ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    }
  };

  let wasMoving = true;
  const step = () => {
    const r2 = REPEL_RADIUS * REPEL_RADIUS;
    let moving = false;
    for (const d of dots) {
      const dx = d.x - pointer.x;
      const dy = d.y - pointer.y;
      const dist2 = dx * dx + dy * dy;
      if (dist2 < r2) {
        const force = (1 - dist2 / r2) * 4;
        const dist = Math.sqrt(dist2) || 1;
        d.vx += (dx / dist) * force;
        d.vy += (dy / dist) * force;
      }
      d.vx = (d.vx + (d.tx - d.x) * 0.06) * 0.82;
      d.vy = (d.vy + (d.ty - d.y) * 0.06) * 0.82;
      d.x += d.vx;
      d.y += d.vy;
      if (Math.abs(d.vx) + Math.abs(d.vy) > 0.01) moving = true;
    }
    // Settled dots look identical frame to frame: draw them round once, then skip redraws.
    if (moving) draw(true);
    else if (wasMoving) draw();
    wasMoving = moving;
  };

  let timer = 0;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(build, 150);
  });
  document.fonts.ready.then(build);
  return { step };
}
