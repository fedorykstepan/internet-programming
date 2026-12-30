// Відкриття та закриття модального вікна підписки.
const modal = document.getElementById('modal');
const form = document.getElementById('subscribe-form');
const message = document.getElementById('subscribe-message');

document.getElementById('open-modal').addEventListener('click', () => {
  modal.hidden = false;
  document.getElementById('email').focus();
});

function closeModal() {
  modal.hidden = true;
}

document.getElementById('close-modal').addEventListener('click', closeModal);

// Клік по затемненому фону теж закриває вікно.
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('email').value;
  message.textContent = 'Дякуємо! Адресу ' + email + ' збережено для розсилки.';
  message.hidden = false;
  form.reset();
  closeModal();
});
