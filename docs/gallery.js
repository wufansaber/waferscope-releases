const buttons = [...document.querySelectorAll('.switcher button')];
function selectScreen(button) {
  for (const item of buttons) {
    const active = item === button;
    item.setAttribute('aria-pressed', String(active));
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  }
}
for (const button of buttons) {
  button.addEventListener('click', () => selectScreen(button));
}
selectScreen(buttons[0]);
