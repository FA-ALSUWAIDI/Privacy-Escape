// Shared, accessible mission briefings for all three rooms.
const briefingConfigs = [
  { dialog: 'mcqDialog', open: 'openMcq', close: 'closeMcq', begin: 'beginMcq', destination: 'rooms/room1.html', resetScore: true },
  { dialog: 'room2Dialog', open: 'openRoom2', close: 'closeRoom2', begin: 'beginRoom2', destination: 'rooms/room2.html' },
  { dialog: 'room3Dialog', open: 'openRoom3', close: 'closeRoom3', begin: 'beginRoom3', destination: 'rooms/room3.html' }
];
let activeBriefing = null;
let previousFocus = null;

function openBriefing(config) {
  previousFocus = document.activeElement;
  activeBriefing = config;
  const dialog = document.getElementById(config.dialog);
  dialog.hidden = false;
  document.body.classList.add('dialog-open');
  document.getElementById(config.close).focus();
}
function closeBriefing() {
  if (!activeBriefing) return;
  document.getElementById(activeBriefing.dialog).hidden = true;
  document.body.classList.remove('dialog-open');
  activeBriefing = null;
  if (previousFocus && previousFocus.isConnected) previousFocus.focus();
}
briefingConfigs.forEach(config => {
  const dialog = document.getElementById(config.dialog);
  document.getElementById(config.open).addEventListener('click', () => openBriefing(config));
  document.getElementById(config.close).addEventListener('click', closeBriefing);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeBriefing(); });
  document.getElementById(config.begin).addEventListener('click', () => {
    if (config.resetScore) sessionStorage.setItem('privacyScore', '100');
    window.location.href = config.destination;
  });
});
document.addEventListener('keydown', event => {
  if (!activeBriefing) return;
  if (event.key === 'Escape') { event.preventDefault(); closeBriefing(); return; }
  if (event.key !== 'Tab') return;
  const first = document.getElementById(activeBriefing.close);
  const last = document.getElementById(activeBriefing.begin);
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
