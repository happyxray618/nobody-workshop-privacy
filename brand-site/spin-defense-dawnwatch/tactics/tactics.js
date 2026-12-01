for (const tactic of document.querySelectorAll('.tactic')) {
  const options = tactic.querySelectorAll('button[data-choice]');
  const hint = tactic.querySelector('.tactic-hint');
  const result = tactic.querySelector('.tactic-result');
  const video = result.querySelector('video');

  for (const button of options) {
    button.addEventListener('click', () => {
      const correct = button.dataset.choice === tactic.dataset.correct;
      for (const option of options) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      if (!correct && !result.hidden) video.pause();
      result.hidden = !correct;
      hint.textContent = correct ? 'Correct. The gameplay clip is ready below.' : 'That formation counters a different threat. Try the other line.';
    });
  }
}
