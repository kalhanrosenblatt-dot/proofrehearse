(function () {
  'use strict';
  function init(root) {
    const input = [...root.querySelectorAll('[data-star]')];
    const answer = root.querySelector('[data-answer]');
    const status = root.querySelector('[data-status]');
    const length = root.querySelector('[data-length]');
    const copy = root.querySelector('[data-copy]');
    const sample = [
      'At a campus food pantry, volunteers sometimes packed incomplete orders.',
      'I was responsible for checking orders before pickup.',
      'I made a one-page checklist and compared every bag with its packing list. I flagged missing items before moving the order to the pickup shelf.',
      'We caught six missing items during my next shift, before any orders went out.'
    ];
    function clearOutput() {
      answer.value = '';
      copy.disabled = true;
      length.hidden = true;
    }
    function build() {
      const parts = input.map(el => el.value.trim().replace(/\s+/g, ' '));
      const missing = parts.findIndex(part => !part);
      if (missing !== -1) {
        clearOutput();
        status.textContent = 'Add a note to each of the four sections first.';
        input[missing].focus();
        return;
      }
      answer.value = parts.map(part => /[.!?…]["'’”)]*$/.test(part) ? part : part + '.').join(' ');
      const words = answer.value.split(/\s+/).length;
      const seconds = Math.max(1, Math.round(words * 60 / 135));
      length.textContent = words + (words === 1 ? ' word' : ' words') + ' · about ' + seconds + ' sec aloud at 135 words/min.';
      length.hidden = false;
      copy.disabled = false;
      status.textContent = 'Answer ready. Read it aloud before practicing.';
    }
    input.forEach(el => el.addEventListener('input', () => {
      if (answer.value) {
        clearOutput();
        status.textContent = 'Notes changed. Build the answer again.';
      } else {
        status.textContent = '';
      }
    }));
    root.querySelector('[data-build]').addEventListener('click', build);
    root.querySelector('[data-example]').addEventListener('click', () => {
      if (input.some(el => el.value.trim()) && !window.confirm('Replace your notes with a fictional example?')) return;
      input.forEach((el, i) => { el.value = sample[i]; });
      build();
      status.textContent = 'Fictional example loaded. Replace it with your own experience.';
    });
    root.querySelector('[data-reset]').addEventListener('click', () => {
      input.forEach(el => { el.value = ''; });
      clearOutput();
      status.textContent = 'Notes and answer cleared.';
      input[0].focus();
    });
    copy.addEventListener('click', async () => {
      const value = answer.value;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        status.textContent = 'Answer copied.';
      } catch (error) {
        answer.focus();
        answer.select();
        status.textContent = 'Answer selected. Use your device’s Copy command.';
      }
    });
  }
  function start() { document.querySelectorAll('.rats-story').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}());
