'use strict';

const views = document.querySelector('.views');
const buttons = views.querySelectorAll('button');
function selectView(selected) {
  for (const button of buttons) {
    const active = button === selected;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => selectView(button));
}
selectView(buttons[0]);
views.hidden = false;

const form = document.getElementById('check');
const note = document.getElementById('note');
const result = form.querySelector('output');
function checkNote() {
  // Keep the case-sensitive substring check in sync with agentctl/feedback_demo.py.
  result.value = note.value.includes('verified')
    ? 'Pass · Exit 0. Found “verified” in the text.'
    : 'Fail · Exit 1. The text is missing “verified”.';
}
form.addEventListener('submit', event => {
  event.preventDefault();
  checkNote();
});
form.addEventListener('input', () => { result.value = ''; });
form.addEventListener('reset', () => { result.value = ''; });
document.getElementById('revision').addEventListener('click', () => {
  note.value = 'verified';
  checkNote();
});
form.hidden = false;
