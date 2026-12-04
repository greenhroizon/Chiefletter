(() => {
  document.querySelectorAll('[data-guide-exercise]').forEach(exercise => {
    const section = exercise.querySelector('[data-guide-section]');
    const expectedField = exercise.querySelector('[data-guide-expected]');
    const checkField = exercise.querySelector('[data-guide-check]');
    const output = exercise.querySelector('[data-guide-result]');
    const buildButton = exercise.querySelector('[data-guide-build]');

    buildButton.addEventListener('click', () => {
      const expected = expectedField.value.trim();
      const check = checkField.value.trim();
      output.replaceChildren();

      if (!expected || !check) {
        output.textContent = 'Add the result you expect and what you will inspect if it differs.';
        return;
      }

      const title = document.querySelector('.article-content h1')?.textContent.trim() || 'Chiefletter guide';
      const note = `Guide: ${title}\nSection: ${section.selectedOptions[0].textContent}\nExpected result: ${expected}\nIf it differs, inspect: ${check}`;
      const preview = document.createElement('pre');
      preview.textContent = note;

      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'secondary-button';
      copyButton.textContent = 'Copy note';
      copyButton.addEventListener('click', () => copyText(note, copyButton));

      output.append(preview, copyButton);
    });
  });

  document.querySelectorAll('[data-pr-description]').forEach(builder => {
    builder.querySelector('[data-pr-build]').addEventListener('click', () => {
      const fields = [...builder.querySelectorAll('[data-pr-field]')];
      const [purpose, changes, checks, focus] = fields.map(field => field.value.trim());
      const output = builder.querySelector('[data-pr-output]');
      output.replaceChildren();
      if (!purpose || !changes) {
        output.textContent = 'Add the purpose and the main changes before building the description.';
        return;
      }
      const note = [
        purpose,
        `Changes\n${changes}`,
        checks ? `Checks run\n${checks}` : 'Checks run\nNot listed. Add only checks you actually ran.',
        focus ? `Review focus\n${focus}` : ''
      ].filter(Boolean).join('\n\n');
      const preview = document.createElement('pre');
      preview.textContent = note;
      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'secondary-button';
      copyButton.textContent = 'Copy description';
      copyButton.addEventListener('click', () => copyText(note, copyButton, 'Copy description'));
      output.append(preview, copyButton);
    });
  });

  async function copyText(text, button, label = 'Copy note') {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement('textarea');
        field.value = text;
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      button.textContent = 'Copied';
      window.setTimeout(() => { button.textContent = label; }, 1200);
    } catch {
      button.textContent = 'Select and copy the note';
    }
  }
})();
