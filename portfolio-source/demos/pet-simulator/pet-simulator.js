const form = document.querySelector('#adopt');
const nameInput = document.querySelector('#pet-name');
const panel = document.querySelector('#pet');
const output = document.querySelector('#pet-output');
const status = document.querySelector('#status');

async function loadSimulator() {
  try {
    const engine = await window.createDemoEngine({ showOutput: text => { output.textContent = text.trim(); } });
    const call = (action, result = null) => engine.ccall(action, result);

    function updateStats() {
      document.querySelector('#hunger').textContent = call('pet_hunger', 'number');
      document.querySelector('#boredom').textContent = call('pet_boredom', 'number');
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = nameInput.value.trim();
      if (!name) {
        status.textContent = 'Enter a pet name.';
        nameInput.focus();
        return;
      }
      engine.ccall('pet_start', null, ['string'], [name]);
      document.querySelector('#pet-title').textContent = name;
      updateStats();
      form.hidden = true;
      panel.hidden = false;
      status.hidden = true;
      panel.querySelector('[data-action]').focus();
    });

    for (const button of panel.querySelectorAll('[data-action]')) {
      button.addEventListener('click', () => {
        call(button.dataset.action);
        updateStats();
      });
    }

    document.querySelector('#quit').addEventListener('click', () => {
      call('pet_quit');
      panel.hidden = true;
      form.hidden = false;
      form.reset();
      status.textContent = 'Name a new pet to start over.';
      status.hidden = false;
      nameInput.focus();
    });

    form.querySelector('button').disabled = false;
    status.textContent = 'Enter a name to start.';
  } catch (error) {
    console.error(error);
    status.textContent = 'The simulator could not load. Reload the page to try again.';
  }
}

loadSimulator();
