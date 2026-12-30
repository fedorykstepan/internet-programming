// Форма підписки у футері: сервера немає, тому показуємо повідомлення на сторінці.
const newsletter = document.querySelector('.newsletter');
newsletter.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('news-email').value;
  document.getElementById('news-status').textContent = 'Дякуємо! Адресу ' + email + ' додано до розсилки.';
  newsletter.reset();
});
