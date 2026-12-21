import { stories } from './stories.js';
import { drawTree } from './tree.js';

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

const library = document.querySelector('#library');
const historyPanel = document.querySelector('#history');
const trail = historyPanel.querySelector('ol');
const progress = document.querySelector('#progress');
const diagram = document.querySelector('#tree');
let path;
let endings;

function start(story) {
  rpgScenes = new Map(story.scenes.map(scene => [scene.id, scene]));
  endings = [];
  function collectEndings(id) {
    const scene = rpgScenes.get(id);
    if (!scene.choices.length) endings.push(id);
    for (const choice of scene.choices) collectEndings(choice.next_id);
  }
  collectEndings(1);
  rpgTitle.textContent = story.title;
  rpgInput.value = '';
  rpgSetup.hidden = true;
  rpgGame.hidden = false;
  restart();
}

function restart() {
  path = [];
  trail.replaceChildren();
  historyPanel.open = false;
  renderRpgScene(1);
}

function renderRpgScene(id) {
  const scene = rpgScenes.get(id);
  path.push(id);
  rpgScene.textContent = scene.description;
  rpgChoices.replaceChildren(...scene.choices.map((choice, index) => {
    const button = document.createElement('button');
    const letter = document.createElement('span');
    letter.textContent = index ? 'B' : 'A';
    button.type = 'button';
    button.append(letter, choice.label);
    button.addEventListener('click', () => {
      const item = document.createElement('li');
      item.textContent = letter.textContent + ' · ' + choice.label;
      trail.append(item);
      renderRpgScene(choice.next_id);
    });
    return button;
  }));
  const ending = endings.indexOf(id);
  rpgEnding.hidden = ending < 0;
  rpgEnding.textContent = ending < 0 ? '' : `Ending ${ending + 1} of ${endings.length}`;
  drawTree(diagram, rpgScenes, path);
  historyPanel.hidden = path.length === 1;
  progress.textContent = `Scene ${path.length} · ` + (ending < 0
    ? 'Gold marks your path. A goes left, B goes right.'
    : 'Your path ends at the gold ring.');
  const focus = path.length === 1 ? rpgTitle : rpgScene;
  focus.focus({ preventScroll: true });
  if (rpgTitle.getBoundingClientRect().top < 0) rpgTitle.scrollIntoView();
}

for (const story of stories) {
  const button = document.createElement('button');
  button.type = 'button';
  const title = document.createElement('strong');
  const teaser = document.createElement('span');
  title.textContent = story.title;
  teaser.textContent = story.teaser;
  button.append(title, teaser);
  button.addEventListener('click', () => start(story));
  library.append(button);
}

rpgForm.addEventListener('submit', async event => {
  event.preventDefault();
  const key = rpgInput.value.trim();
  rpgInput.value = '';
  const submit = rpgForm.querySelector('button');
  library.inert = true;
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
    rpgStatus.hidden = true;
    start(story);
  } catch {
    rpgStatus.textContent = 'The preview server did not respond. Start it again, then retry.';
  } finally {
    library.inert = false;
    submit.disabled = false;
    rpgInput.disabled = false;
    if (!rpgSetup.hidden) rpgInput.focus();
  }
});

document.querySelector('#restart').addEventListener('click', restart);
document.querySelector('#new-story').addEventListener('click', () => {
  rpgScenes = undefined;
  rpgGame.hidden = true;
  rpgSetup.hidden = false;
  rpgStatus.hidden = true;
  document.querySelector("#start-title").focus();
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
