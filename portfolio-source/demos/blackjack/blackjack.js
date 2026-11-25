const transcript = document.querySelector('#transcript');
const status = document.querySelector('#status');
const deal = document.querySelector('#deal');
const hit = document.querySelector('#hit');
const stand = document.querySelector('#stand');

let engine;
let resolveChoice;

function appendOutput(text) {
  transcript.append(text);
  transcript.scrollTop = transcript.scrollHeight;
}

function showError(error) {
  console.error(error);
  status.textContent = 'The game stopped. Reload this page to try again.';
  deal.disabled = hit.disabled = stand.disabled = true;
}

function chooseHit(output) {
  appendOutput(output);
  status.textContent = 'Choose Hit or Stand';
  hit.disabled = stand.disabled = false;
  hit.focus();
  return new Promise(resolve => { resolveChoice = resolve; });
}

function submitChoice(label, key) {
  if (!resolveChoice) return;
  const resumeRound = resolveChoice;
  resolveChoice = undefined;
  appendOutput(`${label}\n`);
  hit.disabled = stand.disabled = true;
  resumeRound(key.charCodeAt(0));
}

async function playRound() {
  deal.disabled = true;
  transcript.textContent = '';
  status.textContent = 'Dealing';
  try {
    await engine.ccall('blackjack_play', null, [], [], { async: true });
    status.textContent = 'Round complete';
    deal.textContent = 'Deal again';
    deal.disabled = false;
    deal.focus();
  } catch (error) {
    showError(error);
  }
}

async function loadGame() {
  try {
    engine = await window.createDemoEngine({ appendOutput, chooseHit });
    status.textContent = 'Ready to deal';
    deal.disabled = false;
  } catch (error) {
    showError(error);
  }
}

deal.addEventListener('click', playRound);
hit.addEventListener('click', () => submitChoice('Hit', 'Y'));
stand.addEventListener('click', () => submitChoice('Stand', 'N'));
loadGame();
