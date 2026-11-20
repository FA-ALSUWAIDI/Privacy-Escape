"use strict";
(() => {
  const keys = ['room1Completed', 'room2Completed', 'room3Completed'];
  const scores = ['mcqFinalScore', 'room2LastScore', 'room3Score'];
  const done = keys.map(key => sessionStorage.getItem(key) === 'true');
  const count = done.filter(Boolean).length;
  const percent = Math.round(count / 3 * 100);
  document.getElementById('completedRooms').textContent = `${count} of 3 Rooms Completed`;
  document.getElementById('progressPercent').textContent = `${percent}%`;
  document.getElementById('progressFill').style.width = `${percent}%`;
  document.getElementById('progressTrack').setAttribute('aria-valuenow', String(count));
  document.getElementById('progressDescription').textContent = count === 3
    ? 'All three rooms completed. Your final report is ready.'
    : 'Complete all three rooms to unlock your final report.';
  document.querySelectorAll('[data-progress-room]').forEach((card, index) => {
    const completed = done[index];
    card.classList.toggle('is-completed', completed);
    card.querySelector('.mission-progress-icon').textContent = completed ? '✓' : `0${index + 1}`;
    card.querySelector('.mission-progress-state').textContent = completed ? 'Completed' : 'Not started';
    const scoreElement = card.querySelector('.mission-progress-score');
    const raw = sessionStorage.getItem(scores[index]);
    const score = raw === null ? NaN : Number(raw);
    if (completed && Number.isFinite(score) && score >= 0 && score <= 100) {
      scoreElement.textContent = `${Math.round(score)}% ${index === 1 ? 'privacy index' : 'quiz score'}`;
      scoreElement.hidden = false;
    }
  });
  document.querySelectorAll('[data-room-status]').forEach((el, index) => {
    if (done[index]) {
      el.textContent = 'COMPLETED';
      el.classList.add('room-status--completed');
    }
  });
  document.getElementById('reportUnlocked').hidden = count !== 3;
  document.getElementById('reportLink').hidden = count !== 3;
  document.getElementById('resetProgress').addEventListener('click', () => {
    if (!window.confirm('Reset all mission progress and results for this tab? This cannot be undone.')) return;
    ['room1Completed', 'room2Completed', 'room3Completed', 'mcqFinalScore', 'mcqMistakes',
      'mcqProgress', 'privacyScore', 'room2LastScore', 'room2RiskCategories',
      'room3Score', 'room3Mistakes'].forEach(key => sessionStorage.removeItem(key));
    window.location.reload();
  });
})();
