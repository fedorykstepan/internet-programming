# Програмування в Internet

Лабораторні та практичні роботи з дисципліни «Програмування в Internet».

| | |
|---|---|
| Студент | Степан Федорик |
| Група | МТ-42 |
| Навчальний заклад | ВСП «Фаховий коледж інформаційних технологій НУ «Львівська політехніка» |
| Викладач | Ігор Тупичак |

Сайт: **https://fedoryk-internet-programming.netlify.app/** — головна сторінка з меню всіх робіт.

## Роботи

| № | Тема | Код | Сайт |
|---|---|---|---|
| ЛР 1 | Вебсторінка зі статичним текстом. Розміщення в інтернеті | [lab1/](lab1/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab1/index.html) |
| ЛР 2 | Створення меню сайту. Розміщення проєкту в репозиторії GitHub | [lab2/](lab2/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab2/index.html) |
| ЛР 3 | Вебсторінка з графічними елементами та мультимедіа | [lab3/](lab3/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab3/index.html) |
| ЛР 4 | Вебсторінка з формою «Анкета студента» | [lab4/](lab4/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab4/index.html) |
| ЛР 5 | CSS, блочна модель, інструменти Developer Tools | [lab5/](lab5/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab5/index.html) |
| ЛР 6 | Плаваючі, багатоколонкові та модальні елементи | [lab6/](lab6/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab6/index.html) |
| ЛР 7 | Flexbox, Grid Layout, transitions та animations: блок новин | [lab7/](lab7/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab7/index.html) |
| ЛР 8 | SCSS для створення адаптивних стилів | [lab8/](lab8/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab8/index.html) |
| ЛР 9 | Змінні в JavaScript, робота в консолі браузера | [lab9/](lab9/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab9/index.html) |
| ЛР 10 | Цикли в JavaScript | [lab10/](lab10/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab10/index.html) |
| ЛР 11 | Функції та функціональні вирази JavaScript | [lab11/](lab11/) | [відкрити](https://fedoryk-internet-programming.netlify.app/lab11/index.html) |
| ПР 1 | Блог «Мої три найкращі міста світу» | [pw1/](pw1/) | [відкрити](https://fedoryk-internet-programming.netlify.app/pw1/index.html) |
| ПР 2 | Робота з Figma. Верстка секції Hero | [pw2/](pw2/) | [відкрити](https://fedoryk-internet-programming.netlify.app/pw2/index.html) |
| ПР 3 | Верстка простого сайту компанії | [pw3/](pw3/) | [відкрити](https://fedoryk-internet-programming.netlify.app/pw3/index.html) |
| ПР 4 | Об'єкти JavaScript. Прототипне наслідування | [pw4/](pw4/) | [відкрити](https://fedoryk-internet-programming.netlify.app/pw4/index.html) |

## Структура

- `index.html` — головна сторінка з меню всіх робіт;
- `lab1` … `lab11` — лабораторні роботи, `pw1` … `pw4` — практичні роботи;
- кожна робота виконувалась в окремій вітці (`lab3` … `lab11`, `pw1` … `pw4`), злитій у `master`.

## Локальний перегляд

```
python3 -m http.server 8000
```
і відкрити http://127.0.0.1:8000/ (YouTube і Google Карти в ЛР3 потребують інтернету).

ЛР8: компіляція SCSS — `sass lab8/scss/styles.scss lab8/css/styles.css`.
