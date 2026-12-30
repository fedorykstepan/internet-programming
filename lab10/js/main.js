// Лабораторна робота №10. Варіант 1.

const output = document.getElementById('output');

// Виведення і в консоль, і на сторінку.
function show(text) {
  console.log(text);
  output.textContent += text + '\n';
}

// Перевірка введеного числа: ціле, від min до max. Повертає число або null.
function readInteger(message, min, max) {
  const answer = prompt(message);
  if (answer === null) {
    show('Введення скасовано.');
    return null;
  }
  const n = Number(answer);
  if (!Number.isInteger(n) || n < min || n > max) {
    show('Помилка: потрібно ввести ціле число від ' + min + ' до ' + max + '.');
    return null;
  }
  return n;
}

// ---------- Завдання 1: ромб із цифр ----------
// Рядок i: пробіли, цифри 1..i, потім i-1..1.
function buildRhombus(n) {
  const lines = [];
  for (let i = 1; i <= n; i++) {
    lines.push(makeLine(i, n));
  }
  for (let i = n - 1; i >= 1; i--) {
    lines.push(makeLine(i, n));
  }
  return lines.join('\n');
}

function makeLine(i, n) {
  let line = ' '.repeat(n - i);
  for (let d = 1; d <= i; d++) {
    line += d;
  }
  for (let d = i - 1; d >= 1; d--) {
    line += d;
  }
  return line;
}

// ---------- Завдання 2: S = 1 + 1/2 + 1/3 + ... + 1/n ----------
function harmonicSum(n) {
  const terms = [];
  let sum = 0;
  let k = 1;
  while (k <= n) {
    terms.push(k === 1 ? '1' : '1/' + k);
    sum += 1 / k;
    k++;
  }
  return { series: terms.join(' + '), sum: sum };
}

// ---------- Завдання 3: гра «Вгадай число» ----------
function guessGame() {
  const secret = Math.floor(Math.random() * 20) + 1; // випадкове ціле від 1 до 20
  let attempts = 0;
  let hint = 'Я загадав число від 1 до 20. Спробуйте вгадати!';
  let guess;
  do {
    const answer = prompt(hint);
    if (answer === null) {
      show('Гру перервано. Загадане число було ' + secret + '.');
      return;
    }
    guess = Number(answer);
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
      hint = 'Потрібно ввести ціле число від 1 до 20. Спробуйте ще раз:';
      show('Некоректне введення: "' + answer + '"');
      continue;
    }
    attempts++;
    if (guess < secret) {
      hint = guess + ' — замало. Загадане число більше.';
      show(guess + ': більше');
    } else if (guess > secret) {
      hint = guess + ' — забагато. Загадане число менше.';
      show(guess + ': менше');
    }
  } while (guess !== secret);
  show('Вітаю! Ви вгадали число ' + secret + ' за ' + attempts + ' спроб(и).');
}

document.getElementById('task1').addEventListener('click', () => {
  const n = readInteger('Завдання 1. Введіть розмір ромба n (від 1 до 9):', 1, 9);
  if (n !== null) {
    show('Ромб для n = ' + n + ':\n' + buildRhombus(n));
  }
});

document.getElementById('task2').addEventListener('click', () => {
  const n = readInteger('Завдання 2. Введіть кількість членів ряду n (від 1 до 1000):', 1, 1000);
  if (n !== null) {
    const result = harmonicSum(n);
    show('Ряд: S = ' + result.series);
    show('Сума ряду для n = ' + n + ': S = ' + result.sum.toFixed(6));
  }
});

document.getElementById('task3').addEventListener('click', guessGame);
