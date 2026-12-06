const form = document.querySelector('.report-form');
const fields = [form.elements.caseNumber, form.elements.message, form.elements.confirmed];
const status = form.querySelector('[role="status"]');
const button = form.querySelector('button');

function validateField(field) {
  const hint = document.getElementById(field.getAttribute('aria-describedby'));
  const valid = field.validity.valid;
  hint.textContent = valid ? '' : field.dataset.error;
  field.setAttribute('aria-invalid', String(!valid));
  return valid;
}

for (const field of fields) {
  const event = field.type === 'checkbox' ? 'change' : 'input';
  field.addEventListener(event, () => validateField(field));
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const results = fields.map(validateField);
  if (results.includes(false)) {
    status.textContent = 'Исправь поля, отмеченные подсказками.';
    return;
  }

  const report = new CaseReport(new FormData(form));
  report.printToConsole();
  button.disabled = true;
  status.textContent = 'Отправляем сведения…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(report),
    });
    if (!response.ok) throw new Error('Ошибка отправки');

    form.reset();
    status.textContent = 'Сервер принял сведения.';
  } catch {
    status.textContent = 'Не удалось отправить сведения. Проверь, запущен ли API.';
  } finally {
    button.disabled = false;
  }
});
