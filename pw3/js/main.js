// Обробка кнопки підписки та контактної форми (без сервера).
document.getElementById('subscribe-button').addEventListener('click', () => {
  document.getElementById('subscribe-status').textContent =
    'Дякуємо! Ви підписалися на «Puzzle of the Day».';
});

document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('contact-status').textContent =
    'Повідомлення надіслано. Ми відповімо найближчим часом.';
  event.target.reset();
});
