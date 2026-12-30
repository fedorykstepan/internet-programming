// Форми без сервера: після перевірки браузером показуємо підтвердження.
document.querySelectorAll('.js-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelector('.form-status').textContent = form.dataset.message;
    form.reset();
  });
});
