// Track in canvas coordinates so the magnet stays under links and text layered above it.
export function trackMagnet(canvas, redraw) {
  const doc = canvas.ownerDocument;
  const view = doc.defaultView;
  const listeners = new AbortController();
  const passive = { capture: true, passive: true, signal: listeners.signal };
  const position = new Float32Array(4); // Leading xy position and trailing xy position.
  let x = 0, y = 0;
  let pointer = null;

  function target(nextX, nextY) {
    if (nextX === x && nextY === y) return;
    x = nextX;
    y = nextY;
    redraw();
  }
  function release() {
    pointer = null;
    target(0, 0);
  }
  function locate() {
    if (!pointer) return;
    const rect = canvas.getBoundingClientRect();
    const u = (pointer.x - rect.left) / rect.width;
    const v = (pointer.y - rect.top) / rect.height;
    if (u >= 0 && u <= 1 && v >= 0 && v <= 1) target(2*u - 1, 1 - 2*v);
    else target(0, 0);
  }
  function move(event) {
    if (!event.isPrimary) return;
    pointer = { x: event.clientX, y: event.clientY };
    locate();
  }
  function key(event) {
    const step = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[event.key];
    if (!step) return;
    event.preventDefault();
    pointer = null;
    target(Math.max(-1, Math.min(1, x + step[0])), Math.max(-1, Math.min(1, y + step[1])));
  }
  doc.addEventListener('pointermove', move, passive);
  doc.addEventListener('pointerdown', move, passive);
  doc.addEventListener('pointerup', event => { if (event.isPrimary && event.pointerType !== 'mouse') release(); }, passive);
  doc.addEventListener('pointercancel', event => { if (event.isPrimary) release(); }, passive);
  doc.addEventListener('pointerout', event => { if (event.isPrimary && !event.relatedTarget) release(); }, passive);
  doc.addEventListener('scroll', locate, passive);
  view.addEventListener('blur', release, passive);
  canvas.addEventListener('keydown', key, { signal: listeners.signal });
  return {
    locate,
    get moving() { return Math.hypot(x - position[2], y - position[3]) > 1e-4; },
    sample(elapsed, animated) {
      const lead = animated ? -Math.expm1(-18 * elapsed) : 1;
      const trail = animated ? -Math.expm1(-3.8 * elapsed) : 1;
      position[0] += (x - position[0]) * lead;
      position[1] += (y - position[1]) * lead;
      position[2] += (x - position[2]) * trail;
      position[3] += (y - position[3]) * trail;
      return position;
    },
    dispose() { listeners.abort(); }
  };
}
