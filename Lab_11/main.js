
function calculateSum(n) {
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum += i;
}
return sum;
}




const multiply = function(a, b) {
return a * b;
};




const power = (a, b) => a ** b;





function harmonicSeries(n) {
if (n <= 0) {
return 0;
}
return 1 / n + harmonicSeries(n - 1);
}






function createMultiplier(multiplier) {
return function(number) {
return number * multiplier;
};
}







function processSet(set, callback) {
set.forEach(element => {
callback(element);
});
}




console.log("Завдання 1:", calculateSum(5));
console.log("Завдання 2:", multiply(4, 3));
console.log("Завдання 3:", power(2, 3));
console.log("Завдання 4:", harmonicSeries(4));

const double = createMultiplier(2);
console.log("Завдання 5:", double(4));

const numbers = new Set([1, 2, 3, 4, 5]);

console.log("Завдання 6:");
processSet(numbers, element => {
console.log(element);
});