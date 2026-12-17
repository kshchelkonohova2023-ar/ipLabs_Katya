
function Base() {
}


Base.prototype.addItem = function(listName, item) {
    this[listName].push(item);
};

// Об'єкт Course
function Course(name) {
    this.name = name;
    this.students = [];
}

Course.prototype = Object.create(Base.prototype);
Course.prototype.constructor = Course;

Course.prototype.addStudent = function(student) {
    this.addItem("students", student);
};

// Об'єкт Teacher
function Teacher(name) {
    this.name = name;
    this.courses = [];
}

Teacher.prototype = Object.create(Base.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function(course) {
    this.addItem("courses", course);
};

// Об'єкт Student
function Student(name) {
    this.name = name;
    this.courses = [];
}

Student.prototype = Object.create(Base.prototype);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function() {
    console.log("Курси студента " + this.name + ":");
    console.log(this.courses);
};

// Створення тестових об'єктів
const course1 = new Course("JavaScript");
const course2 = new Course("HTML та CSS");

const teacher1 = new Teacher("Ігор Тупичак");

const student1 = new Student("Уляна");
const student2 = new Student("Андрій");

// Додавання студентів до курсів
course1.addStudent(student1.name);
course1.addStudent(student2.name);

course2.addStudent(student1.name);

// Додавання курсів викладачу
teacher1.addCourse(course1.name);
teacher1.addCourse(course2.name);

// Додавання курсів студентам
student1.addItem("courses", course1.name);
student1.addItem("courses", course2.name);

student2.addItem("courses", course1.name);

// Перевірка роботи методів
console.log("Курс:", course1);
console.log("Викладач:", teacher1);

student1.viewCourses();
student2.viewCourses();