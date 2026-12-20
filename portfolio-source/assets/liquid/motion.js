(() => {
  const root = document.documentElement;
  const field = document.querySelector('.liquid-field');
  const toggle = document.querySelector('.motion-toggle');
  const sculpture = document.querySelector('.liquid-sculpture');
  const film = document.querySelector('.alloy-film');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  // Local-file previews have no shared web origin for a session preference.
  const storage = location.protocol === 'file:' ? null : window.sessionStorage;
  let choice = storage?.getItem('portfolio-ambient-motion');
  let running;
  let inView = false;
  let glass;
  let loadingGlass = false;
  let frame = 0;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let magnet = null;
  let lastFrame = 0;
  let ripple = null;

  function prismMotion() {
    return choice ? (running ? 'playing' : 'paused') : 'auto';
  }

  // Keep the existing poster visible until the WebGL scene can take over.
  async function mountPrism() {
    if (location.protocol === 'file:') return;
    loadingGlass = true;
    const canvas = document.createElement('canvas');
    canvas.className = 'prism';
    canvas.tabIndex = 0;
    canvas.setAttribute('aria-label', 'Prism light patterns. Use the arrow keys to steer.');
    try {
      const { createGlass, presets } = await import('../../glass/index.js');
      sculpture.after(canvas);
      glass = createGlass(canvas, {
        ...presets.prism,
        motion: prismMotion(),
        speed: 0.28,
        yaw: -0.28,
        maxPixels: 300000
      });
      sculpture.hidden = true;
      film.pause();
    } catch (error) {
      canvas.remove();
      console.warn('Prism unavailable. Keeping the original hero film.', error);
    } finally {
      loadingGlass = false;
      syncFilm();
    }
  }

  function syncFilm() {
    if (!film || glass || loadingGlass) return;
    if (running && inView && !document.hidden) {
      film.play().catch(error => {
        if (error.name !== 'AbortError') console.error('Ambient film could not play.', error);
      });
    } else {
      film.pause();
    }
  }

  function positionLayers() {
    field.style.setProperty('--drift-x', `${x * -23}px`);
    field.style.setProperty('--drift-y', `${y * -18}px`);
    if (sculpture && !glass) {
      sculpture.style.setProperty('--attract-x', `${x * 30}px`);
      sculpture.style.setProperty('--attract-y', `${y * 23}px`);
      sculpture.style.setProperty('--liquid-lean', `${(targetX - x) * 8}deg`);
    }
  }

  function drift(time) {
    const elapsed = Math.min(time - lastFrame, 50);
    lastFrame = time;
    const follow = 1 - Math.exp(-elapsed / 125);
    x += (targetX - x) * follow;
    y += (targetY - y) * follow;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) < .002) {
      x = targetX;
      y = targetY;
      frame = 0;
    } else {
      frame = requestAnimationFrame(drift);
    }
    positionLayers();
  }

  function aim(horizontal, vertical) {
    targetX = horizontal;
    targetY = vertical;
    if (!frame) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(drift);
    }
  }

  function releaseMagnet() {
    if (magnet) {
      magnet.style.removeProperty('--pull-x');
      magnet.style.removeProperty('--pull-y');
      magnet = null;
    }
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    x = y = targetX = targetY = 0;
    releaseMagnet();
    ripple?.remove();
    ripple = null;
    positionLayers();
  }

  function syncMotion() {
    running = choice === 'running' || (choice !== 'paused' && !preference.matches);
    root.dataset.motion = running ? 'running' : 'paused';
    glass?.setOptions({ motion: prismMotion() });
    toggle.ariaLabel = running ? 'Pause ambient motion' : 'Resume ambient motion';
    toggle.title = toggle.ariaLabel;
    field.classList.toggle('field-suspended', document.hidden);
    if (!running || document.hidden) reset();
    syncFilm();
  }

  toggle.addEventListener('click', () => {
    choice = running ? 'paused' : 'running';
    storage?.setItem('portfolio-ambient-motion', choice);
    syncMotion();
  });
  preference.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  if (sculpture) {
    mountPrism();
    window.addEventListener('pagehide', event => {
      if (event.persisted) return;
      glass?.dispose();
      glass = null;
    });
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncFilm();
    }).observe(sculpture);
  }
  document.addEventListener('pointermove', event => {
    if (!running || !finePointer.matches || event.pointerType === 'touch') return;
    aim(2 * event.clientX / innerWidth - 1, 2 * event.clientY / innerHeight - 1);
    const button = event.target.closest('.button, .carousel-controls button:enabled, .motion-toggle');
    if (button !== magnet) releaseMagnet();
    if (button) {
      magnet = button;
      const box = button.getBoundingClientRect();
      const dx = (event.clientX - box.left) / box.width - .5;
      const dy = (event.clientY - box.top) / box.height - .5;
      button.style.setProperty('--pull-x', `${dx * 9}px`);
      button.style.setProperty('--pull-y', `${dy * 7}px`);
    }
  }, {passive: true});
  document.addEventListener('pointerdown', event => {
    if (!running || !event.isPrimary || event.button !== 0 || event.target.closest('video, .motion-toggle')) return;
    ripple?.remove();
    ripple = document.createElement('span');
    ripple.className = 'liquid-ripple';
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    document.body.append(ripple);
    const ring = ripple;
    ring.addEventListener('animationend', () => {
      ring.remove();
      if (ring === ripple) ripple = null;
    }, {once: true});
  }, {passive: true});
  document.documentElement.addEventListener('pointerleave', () => {
    releaseMagnet();
    if (running) aim(0, 0);
  });
  toggle.hidden = false;
  syncMotion();
})();
