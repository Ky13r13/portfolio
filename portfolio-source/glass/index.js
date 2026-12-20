import { pipeline } from './gpu.js';
import { readOptions, paletteColors } from './options.js';
import { trackMagnet } from './magnet.js';
export { palettes, forms, presets, schema } from './options.js';

const mounted = new WeakSet();
const steered = form => form === 'flux' || form === 'spectrum' || form === 'water';
// Numeric options glide toward new values instead of jumping.
const gliding = ['ior', 'dispersion', 'iridescence', 'pull', 'speed', 'yaw', 'pitch', 'analyzer', 'grating'];

/** Mount an independent glass scene on a dedicated, CSS-sized canvas. */
export function createGlass(canvas, options = {}) {
  if (!(canvas instanceof HTMLCanvasElement)) throw new TypeError('createGlass requires a canvas element.');
  if (mounted.has(canvas)) throw new Error('This canvas already has a glass renderer.');
  let state = readOptions(options);
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) throw new Error('Liquid glass requires a browser with WebGL 2 enabled.');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let gpu = pipeline(gl, null);
  let source = null, imageAspect = 0;
  let frame = 0, lastTime = null, time = 0;
  let visible = true, disposed = false;
  let magnet = null;
  let width = canvas.clientWidth, height = canvas.clientHeight;
  const checkLive = () => { if (disposed) throw new Error('Glass renderer has been disposed.'); };
  const playing = () => state.speed > 0 && (state.motion === 'playing' || (state.motion === 'auto' && !reduced.matches));
  const shown = Object.fromEntries(gliding.map(key => [key, state[key]]));
  shown.speed = playing() ? state.speed : 0;
  const colors = Float32Array.from(paletteColors[state.palette]);

  function glide(elapsed) {
    const k = reduced.matches ? 1 : -Math.expm1(-9 * elapsed);
    const palette = paletteColors[state.palette];
    let moving = false;
    for (let i = 0; i < 9; ++i) {
      colors[i] += (palette[i] - colors[i]) * k;
      if (Math.abs(palette[i] - colors[i]) < 1e-3) colors[i] = palette[i]; else moving = true;
    }
    for (const key of gliding) {
      const target = key === 'speed' && !playing() ? 0 : state[key]; // pausing slows to a stop
      let gap = target - shown[key];
      if (key === 'yaw') gap = Math.atan2(Math.sin(gap), Math.cos(gap)); // turn the short way across ±π
      shown[key] = Math.abs(gap * (1 - k)) < 1e-4 ? target : shown[key] + gap * k;
      moving ||= shown[key] !== target;
    }
    return moving;
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = null;
  }
  function requestFrame() {
    if (!frame && !disposed && gpu && width > 0 && height > 0 && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    const scale = Math.min(devicePixelRatio, Math.sqrt(state.maxPixels / (width * height)));
    const w = Math.max(1, Math.floor(width * scale)), h = Math.max(1, Math.floor(height * scale));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    // Clamp so a stalled frame doesn't lurch the scene forward.
    const elapsed = lastTime === null ? 0 : Math.min(0.1, (now - lastTime) * 0.001);
    lastTime = now;
    const moving = glide(elapsed);
    time += elapsed * shown.speed;
    const pole = magnet?.sample(elapsed, !reduced.matches);
    gpu.draw({ ...state, ...shown }, time, imageAspect, pole, colors);
    if (playing() || moving || magnet?.moving) requestFrame();
    else lastTime = null;
  }
  function refresh() { stop(); requestFrame(); }
  const size = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    magnet?.locate();
    refresh();
  });
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
  function lost(event) { event.preventDefault(); stop(); gpu = null; }
  function restored() { gpu = pipeline(gl, source); requestFrame(); }
  mounted.add(canvas);
  if (steered(state.form)) magnet = trackMagnet(canvas, requestFrame);
  size.observe(canvas);
  intersection.observe(canvas);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);
  requestFrame();

  return {
    get options() { return state; },
    setOptions(patch) {
      checkLive();
      const updated = readOptions(patch, state);
      if (steered(updated.form) !== steered(state.form)) {
        magnet?.dispose();
        magnet = steered(updated.form) ? trackMagnet(canvas, requestFrame) : null;
      }
      state = updated;
      requestFrame();
    },
    setBackdrop(image) {
      checkLive();
      let aspect = 0;
      if (image !== null) {
        const isImage = image instanceof HTMLImageElement;
        if (!isImage && !(image instanceof HTMLCanvasElement)) throw new TypeError('Backdrop must be a loaded image, a canvas, or null.');
        const w = isImage ? image.naturalWidth : image.width, h = isImage ? image.naturalHeight : image.height;
        if (!w || !h) throw new Error('Backdrop must have nonzero dimensions.');
        aspect = w / h;
      }
      if (!gpu) throw new Error('Restore the WebGL context before changing the backdrop.');
      gpu.setBackdrop(image);
      source = image;
      imageAspect = aspect;
      requestFrame();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      magnet?.dispose();
      size.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      reduced.removeEventListener('change', refresh);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      gpu?.dispose();
      gpu = null;
      source = null;
      mounted.delete(canvas);
    }
  };
}
