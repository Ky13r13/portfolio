const canvas = document.querySelector('#cad-model');
const options = document.querySelectorAll('.model-switch button');
const tools = document.querySelector('.cad-tools');
const controls = document.querySelector('.model-switch');
const status = document.querySelector('.cad-status');

async function initialize() {
  const { createViewer } = await import('./cad-viewer.js');
  const viewer = createViewer(canvas);
  tools.querySelector('[data-view="in"]').onclick = () => viewer.zoom(1.25);
  tools.querySelector('[data-view="out"]').onclick = () => viewer.zoom(0.8);
  tools.querySelector('[data-view="reset"]').onclick = viewer.reset;

  async function select(button) {
    const { source, tilt, roll } = button.dataset;
    if (controls.hasAttribute('aria-busy')) return;
    status.hidden = false;
    status.textContent = 'Loading 3D model…';
    controls.setAttribute('aria-busy', 'true');
    try {
      await viewer.show(source, Number(tilt), Number(roll));
      for (const option of options) {
        option.setAttribute('aria-pressed', String(button === option));
        document.getElementById(option.dataset.caption).hidden = option !== button;
      }
      canvas.setAttribute('aria-label', '3D model of the ' + button.textContent.toLowerCase());
      status.hidden = true;
    } catch (error) {
      status.textContent = 'Could not load the ' + button.textContent.toLowerCase() + '.';
      console.error(error);
    } finally {
      controls.removeAttribute('aria-busy');
    }
  }
  for (const button of options) button.onclick = () => select(button);
  await select(options[0]);
}

const observer = new IntersectionObserver(entries => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  observer.disconnect();
  initialize().catch(error => {
    status.textContent = '3D view unavailable. Check that WebGL 2 is enabled or open a project to see the video.';
    console.error(error);
  });
}, {rootMargin: '500px'});
observer.observe(canvas);
