const grid = document.querySelector('.case-grid');
const template = document.getElementById('case-template');
const status = document.getElementById('registry-status');

function makeCard(record) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.querySelector('.case-card__number').textContent = `Дело №${record.id}`;
  card.querySelector('h2').textContent = record.name;
  card.querySelector('.case-card__charge').textContent = record.charge;
  card.querySelector('.case-card__status').textContent = record.status;

  const risk = card.querySelector('.risk');
  risk.textContent = `${record.risk} из 10`;
  risk.classList.toggle('risk--high', record.risk >= 9);
  card.querySelector('.case-card__link').hidden = record.id !== 1;
  return card;
}

async function loadCases() {
  try {
    const response = await fetch('http://127.0.0.1:8000/cases');
    if (!response.ok) throw new Error('Ошибка загрузки');

    const cases = await response.json();
    grid.replaceChildren(...cases.map(makeCard));
    status.textContent = `Обновлено: ${new Date().toLocaleTimeString('ru-RU')}`;
  } catch {
    status.textContent = 'Не удалось загрузить реестр. Проверь, запущен ли API.';
  } finally {
    setTimeout(loadCases, 10000);
  }
}

loadCases();
