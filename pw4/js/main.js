// Практична робота №4. Варіант 1 — «Система управління курсами».

const output = document.getElementById('output');
function show(text) {
  console.log(text);
  output.textContent += text + '\n';
}

// ---------- Спільний прототип для викладача і студента ----------
function Person(name) {
  this.name = name;
  this.courses = [];
}

// Спільні методи зберігаються один раз у Person.prototype.
Person.prototype.hasCourse = function (course) {
  return this.courses.includes(course);
};

Person.prototype.getCourseTitles = function () {
  return this.courses.map(course => course.title);
};

Person.prototype.introduce = function () {
  return 'Я ' + this.name + ', курси: ' + (this.getCourseTitles().join(', ') || 'немає');
};

// ---------- Course ----------
function Course(title) {
  this.title = title;
  this.students = [];
  this.teacher = null;
}

Course.prototype.addStudent = function (student) {
  if (this.students.includes(student)) {
    return false;                       // повторно не додаємо
  }
  this.students.push(student);
  student.courses.push(this);           // зв'язок в обидва боки
  return true;
};

Course.prototype.getStudentNames = function () {
  return this.students.map(student => student.name);
};

// ---------- Teacher ----------
function Teacher(name) {
  Person.call(this, name);              // виклик батьківського конструктора
}
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function (course) {
  if (this.hasCourse(course)) {
    return false;
  }
  this.courses.push(course);
  course.teacher = this;
  return true;
};

// ---------- Student ----------
function Student(name) {
  Person.call(this, name);
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function () {
  if (this.courses.length === 0) {
    return this.name + ' ще не записаний на жоден курс.';
  }
  return this.name + ' навчається на курсах: ' + this.getCourseTitles().join(', ');
};

// ---------- Тестові об'єкти ----------
const web = new Course('Програмування в Internet');
const js = new Course('JavaScript для початківців');

const teacher = new Teacher('Викладач курсу');
const studentA = new Student('Студент А');
const studentB = new Student('Студентка Б');
const studentC = new Student('Студент В');

show('Додано курс web: ' + teacher.addCourse(web));
show('Додано курс js: ' + teacher.addCourse(js));
show('Повторне додавання курсу web: ' + teacher.addCourse(web));

web.addStudent(studentA);
web.addStudent(studentB);
js.addStudent(studentA);
show('Повторний запис Студента А на web: ' + web.addStudent(studentA));

show('Студенти курсу «' + web.title + '»: ' + web.getStudentNames().join(', '));
show('Студенти курсу «' + js.title + '»: ' + js.getStudentNames().join(', '));
show('Викладач курсу «' + web.title + '»: ' + web.teacher.name);
show(teacher.introduce());
show(studentA.viewCourses());
show(studentB.viewCourses());
show(studentC.viewCourses());

// ---------- Перевірка прототипного ланцюжка ----------
show('studentA instanceof Student: ' + (studentA instanceof Student));
show('studentA instanceof Person: ' + (studentA instanceof Person));
show('teacher instanceof Student: ' + (teacher instanceof Student));
show('Object.getPrototypeOf(Student.prototype) === Person.prototype: ' +
  (Object.getPrototypeOf(Student.prototype) === Person.prototype));
show('Метод introduce належить самому studentA: ' + studentA.hasOwnProperty('introduce'));
show('Метод introduce успадковано: ' + ('introduce' in studentA));
