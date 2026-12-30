/*
  Лабораторна робота №9. Змінні, типи даних, hoisting, приведення типів.
  Кожне завдання виконується в окремому блоці try...catch, щоб помилка
  в одному завданні не зупиняла виконання наступних.
*/

// ---------------- Завдання 1: hoisting ----------------
console.log('--- Завдання 1 ---');
try {
  console.log(a); // undefined — оголошення var піднімається (hoisting), а значення ще не присвоєне
  var a = 10;
  console.log(b); // ReferenceError: Cannot access 'b' before initialization (тимчасова мертва зона let)
  let b = 20;
} catch (error) {
  console.log('Помилка:', error.name + ': ' + error.message);
}
try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization (const теж у мертвій зоні)
  const c = 30;
} catch (error) {
  console.log('Помилка:', error.name + ': ' + error.message);
}

// ---------------- Завдання 2: область видимості ----------------
console.log('--- Завдання 2 ---');
function testScope() {
  if (true) {
    var x = 5;    // var має функціональну область видимості
    let y = 10;   // let і const — блокову (лише всередині if)
    const z = 15;
  }
  console.log(x); // 5 — x доступна в усій функції
  try {
    console.log(y); // ReferenceError: y is not defined
  } catch (error) {
    console.log('Помилка:', error.name + ': ' + error.message);
  }
  try {
    console.log(z); // ReferenceError: z is not defined
  } catch (error) {
    console.log('Помилка:', error.name + ': ' + error.message);
  }
}
testScope();

// ---------------- Завдання 3: приведення типів ----------------
console.log('--- Завдання 3 ---');
console.log(5 + "5");        // "55" — число перетворюється на рядок, відбувається конкатенація
console.log("5" - 2);        // 3 — оператор - працює лише з числами, "5" стає 5
console.log(true + false);   // 1 — true = 1, false = 0
console.log(null + 1);       // 1 — null перетворюється на 0
console.log(undefined + 1);  // NaN — undefined перетворюється на NaN
console.log(0 == false);     // true — нестроге порівняння приводить false до 0
console.log(0 === false);    // false — строге порівняння: різні типи (number і boolean)

// ---------------- Завдання 4: const та Object.freeze ----------------
console.log('--- Завдання 4 ---');
const person = {
  name: "John",
  age: 30
};
person.age = 31;            // вміст об'єкта, оголошеного через const, змінювати можна
person.city = "New York";   // і додавати нові властивості теж
console.log(person);        // {name: 'John', age: 31, city: 'New York'}
try {
  person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable. — посилання const змінити не можна
} catch (error) {
  console.log('Помилка:', error.name + ': ' + error.message);
}

// Object.freeze робить об'єкт незмінним (у нестрогому режимі зміни ігноруються без помилки)
const frozenPerson = Object.freeze({ name: "John", age: 30 });
frozenPerson.age = 40;      // ігнорується
frozenPerson.city = "Lviv"; // ігнорується
delete frozenPerson.name;   // ігнорується
console.log(frozenPerson);                   // {name: 'John', age: 30}
console.log(Object.isFrozen(frozenPerson));  // true

// ---------------- Завдання 5: checkType ----------------
console.log('--- Завдання 5 ---');
function checkType(value) {
  return typeof value;
}
console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object" — історична особливість typeof
console.log(checkType(undefined)); // "undefined"
console.log(checkType(true));      // "boolean"
console.log(checkType([1, 2]));    // "object" — масив теж об'єкт
console.log(checkType(() => {}));  // "function"
