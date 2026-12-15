// ================================
// ЗАВДАННЯ 1. РОМБ ІЗ ЦИФР
// ================================

alert("Завдання 1. Побудова ромба");

let n = Number(prompt("Введіть розмір ромба:"));

if (Number.isInteger(n) && n > 0) {

// Верхня частина ромба
for (let i = 1; i <= n; i++) {
    let row = " ".repeat(n - i);

    for (let j = 1; j <= i; j++) {
        row += j;
    }

    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }

    console.log(row);
}

// Нижня частина ромба
for (let i = n - 1; i >= 1; i--) {
    let row = " ".repeat(n - i);

    for (let j = 1; j <= i; j++) {
        row += j;
    }

    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }

    console.log(row);
}
} else {
alert("Введіть додатне ціле число!");
}

// ================================
// ЗАВДАННЯ 2. СУМА ЧИСЛОВОГО РЯДУ
// ================================

alert("Завдання 2. Обчислення суми ряду");

let num = Number(prompt("Введіть кількість членів ряду n:"));

if (Number.isInteger(num) && num > 0) {

let sum = 0;
let series = [];

for (let i = 1; i <= num; i++) {
    sum += 1 / i;
    series.push("1/" + i);
}

console.log("Числовий ряд:");
console.log(series.join(" + "));
console.log("Сума ряду: " + sum);
} else {
alert("Введіть додатне ціле число!");
}

// ================================
// ЗАВДАННЯ 3. ГРА ВІДГАДАЙ ЧИСЛО
// ================================

alert("Завдання 3. Відгадай число від 1 до 20");

let secretNumber = Math.floor(Math.random() * 20) + 1;
let guess;

while (true) {

guess = prompt("Вгадайте число від 1 до 20:");

if (guess === null) {
    alert("Гру завершено.");
    break;
}

guess = Number(guess);

if (guess === secretNumber) {
    alert("Вітаю! Ви вгадали число!");
    break;
} else if (guess > secretNumber) {
    alert("Менше!");
} else {
    alert("Більше!");
}
}