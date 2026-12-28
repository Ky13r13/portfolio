// Only play project previews when the visitor requests them.
(() => {
  const toggle = document.querySelector('.motion-toggle');
  const root = document.documentElement;
  root.dataset.motion = 'paused';
  if (!toggle || !document.querySelector('video.autoplay, .maze-trail')) return;

  function setPlayback(play) {
    root.dataset.motion = play ? 'running' : 'paused';
    toggle.title = toggle.ariaLabel = play ? 'Pause project previews' : 'Play project previews';
  }

  toggle.hidden = false;
  setPlayback(false);
  toggle.addEventListener('click', () => setPlayback(root.dataset.motion !== 'running'));
})();
