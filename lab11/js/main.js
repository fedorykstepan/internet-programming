// Лабораторна робота №11. Варіант 1.

const output = document.getElementById('output');

function show(...parts) {
  console.log(...parts);
  output.textContent += parts.join(' ') + '\n';
}

// Завдання 1. Оголошення функції (function declaration): сума чисел від 1 до n.
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// Завдання 2. Функціональний вираз: добуток двох чисел.
const multiply = function (a, b) {
  return a * b;
};

// Завдання 3. Стрілкова функція: a у степені b.
const power = (a, b) => a ** b;

// Завдання 4. Рекурсивна функція: H(n) = 1 + 1/2 + ... + 1/n.
function harmonicSeries(n) {
  if (n <= 0) {
    return 0;              // базовий випадок: порожня сума
  }
  return 1 / n + harmonicSeries(n - 1);
}

// Завдання 5. Замикання: функція пам'ятає multiplier після завершення createMultiplier.
function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

// Завдання 6*. Застосування колбеку до всіх елементів множини Set.
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}

// ---------- Демонстрація ----------
show('Завдання 1. calculateSum(10) =', calculateSum(10));
show('Завдання 1. calculateSum(100) =', calculateSum(100));
show('Завдання 1. calculateSum(0) =', calculateSum(0));

show('Завдання 2. multiply(6, 7) =', multiply(6, 7));
show('Завдання 2. multiply(-3, 2.5) =', multiply(-3, 2.5));

show('Завдання 3. power(2, 10) =', power(2, 10));
show('Завдання 3. power(5, 0) =', power(5, 0));
show('Завдання 3. power(2, -2) =', power(2, -2));

show('Завдання 4. harmonicSeries(1) =', harmonicSeries(1));
show('Завдання 4. harmonicSeries(5) =', harmonicSeries(5).toFixed(4));
show('Завдання 4. harmonicSeries(10) =', harmonicSeries(10).toFixed(4));

const double = createMultiplier(2);
const triple = createMultiplier(3);
show('Завдання 5. double(8) =', double(8));
show('Завдання 5. triple(8) =', triple(8));

const prices = new Set([100, 250, 400]);
show('Завдання 6. Ціни з ПДВ 20 %:');
processSet(prices, price => show('  ' + price + ' грн → ' + multiply(price, 1.2) + ' грн'));
