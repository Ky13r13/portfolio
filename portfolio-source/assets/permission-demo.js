(() => {
  const allow = document.querySelector('#allow');
  const deny = document.querySelector('#deny');
  const reset = document.querySelector('#reset');
  const status = document.querySelector('#decision');
  const waiting = status.textContent;

  function render(message, pending) {
    status.textContent = message;
    allow.hidden = deny.hidden = !pending;
    reset.hidden = pending;
    (pending ? allow : reset).focus({ preventScroll: true });
  }

  allow.addEventListener('click', () => render('Approved for this edit only. The next edit needs a new decision.', false));
  deny.addEventListener('click', () => render('Denied. The agent receives your decision and skips this edit.', false));
  reset.addEventListener('click', () => render(waiting, true));
})();
