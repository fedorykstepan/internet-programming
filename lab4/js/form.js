// Показ значення повзунка та виведення даних анкети після надсилання.
const form = document.getElementById('student-form');
const interest = document.getElementById('interest');
const interestValue = document.getElementById('interest-value');

interest.addEventListener('input', () => {
  interestValue.textContent = interest.value;
});

// Після скидання форми ховаємо таблицю і повертаємо значення повзунка.
form.addEventListener('reset', () => {
  document.getElementById('result').hidden = true;
  interestValue.textContent = interest.defaultValue;
});

form.addEventListener('submit', (event) => {
  // Сервера немає, тому дані не відправляються, а показуються під формою.
  event.preventDefault();
  const data = new FormData(form);
  const names = {
    fullname: "Повне ім'я", email: 'Email', age: 'Вік', birth: 'Дата народження',
    gender: 'Стать', languages: 'Мови', country: 'Країна', subjects: 'Предмети',
    interest: 'Інтерес до КН', skills: 'Навички', resume: 'Резюме',
    color: 'Колір', study_time: 'Час навчання'
  };
  const table = document.getElementById('result-table');
  table.innerHTML = '';
  for (const key in names) {
    let values = data.getAll(key);
    if (key === 'resume') {
      values = values.filter((f) => f.name).map((f) => f.name);
    }
    const row = table.insertRow();
    row.insertCell().textContent = names[key];
    row.insertCell().textContent = values.join(', ') || '—';
  }
  document.getElementById('result').hidden = false;
  console.log('Анкету заповнено, полів виведено:', table.rows.length);
});
