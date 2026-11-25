const gradesForm = document.querySelector('#grades-form');
const scheduleForm = document.querySelector('#schedule-form');
const gradeResult = document.querySelector('#grade-result');
const scheduleResult = document.querySelector('#schedule-result');
const status = document.querySelector('#status');

function validateScores(text) {
  const names = new Set();
  const rows = [];
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const [name, ...scores] = line.split(',').map(value => value.trim());
    if (!name || !scores.length) {
      throw new Error(`Line ${index + 1} needs a name and at least one score.`);
    }
    if (names.has(name)) throw new Error(`Use a unique name on line ${index + 1}.`);
    if (scores.some(score => !/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(score) || Number(score) > 100)) {
      throw new Error(`Every score on line ${index + 1} must be a number from 0 to 100.`);
    }
    names.add(name);
    rows.push([name, ...scores].join(','));
  }
  if (!rows.length) throw new Error('Enter at least one student and score.');
  return rows.join('\n');
}

async function loadCalculator() {
  try {
    let output;
    const engine = await window.createDemoEngine({ showOutput: text => { output.textContent = text.trim(); } });

    gradesForm.addEventListener('submit', event => {
      event.preventDefault();
      output = gradeResult;
      try {
        const csv = validateScores(document.querySelector('#scores').value);
        const assignment = document.querySelector('#assignment').valueAsNumber;
        const student = document.querySelector('#student').value.trim();
        if (!student) throw new Error('Enter a student name to look up.');
        engine.ccall('calculate_grades', null, ['string', 'number', 'string'], [csv, assignment, student]);
      } catch (error) {
        output.textContent = error.message;
      }
    });

    scheduleForm.addEventListener('submit', event => {
      event.preventDefault();
      output = scheduleResult;
      const time = document.querySelector('#time').value.replace(':', '');
      const days = document.querySelector('#days').value;
      engine.ccall('find_courses', null, ['string', 'string'], [time, days]);
    });

    gradesForm.querySelector('button').disabled = false;
    scheduleForm.querySelector('button').disabled = false;
    status.hidden = true;
  } catch (error) {
    console.error(error);
    status.textContent = 'The calculator could not load. Reload the page to try again.';
  }
}

loadCalculator();
