const rpgSetup = document.querySelector('#setup');
const rpgForm = document.querySelector('#generate');
const rpgInput = document.querySelector('#api-key');
const rpgStatus = document.querySelector('#status');
const rpgGame = document.querySelector('#game');
const rpgTitle = document.querySelector('#story-title');
const rpgScene = document.querySelector('#scene');
const rpgChoices = document.querySelector('#choices');
const rpgEnding = document.querySelector('#ending');
let rpgScenes;

function renderRpgScene(id, focusTarget = rpgScene) {
  const scene = rpgScenes.get(id);
  rpgScene.textContent = scene.description;
  rpgChoices.replaceChildren(...scene.choices.map(choice => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice.label;
    button.addEventListener('click', () => renderRpgScene(choice.next_id));
    return button;
  }));
  rpgEnding.hidden = scene.choices.length !== 0;
  focusTarget.focus();
}

rpgForm.addEventListener('submit', async event => {
  event.preventDefault();
  const key = rpgInput.value.trim();
  rpgInput.value = '';
  const submit = rpgForm.querySelector('button');
  submit.disabled = true;
  rpgInput.disabled = true;
  rpgStatus.textContent = 'Generating a story. This can take a minute.';
  rpgStatus.hidden = false;
  try {
    const response = await fetch('/api/rpg/story', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}` },
      cache: 'no-store',
    });
    const story = await response.json();
    if (!response.ok) {
      rpgStatus.textContent = story.error;
      return;
    }
    rpgScenes = new Map(story.scenes.map(scene => [scene.id, scene]));
    rpgTitle.textContent = story.title;
    rpgSetup.hidden = true;
    rpgGame.hidden = false;
    rpgStatus.hidden = true;
    renderRpgScene(1, rpgTitle);
  } catch {
    rpgStatus.textContent = 'The preview server did not respond. Start it again, then retry.';
  } finally {
    submit.disabled = false;
    rpgInput.disabled = false;
    if (!rpgSetup.hidden) rpgInput.focus();
  }
});

document.querySelector('#restart').addEventListener('click', () => renderRpgScene(1));
document.querySelector('#new-story').addEventListener('click', () => {
  rpgScenes = undefined;
  rpgGame.hidden = true;
  rpgSetup.hidden = false;
  rpgInput.focus();
});

async function detectRpgRunner() {
  if (location.origin !== 'http://127.0.0.1:4173') return;
  try {
    const response = await fetch('/api/rpg/ready', { cache: 'no-store' });
    if (!response.ok || !(await response.json()).ready) return;
    document.querySelector('#local-setup').hidden = true;
    rpgForm.hidden = false;
  } catch {
    rpgStatus.textContent = 'The local preview is unavailable.';
    rpgStatus.hidden = false;
  }
}

detectRpgRunner();
