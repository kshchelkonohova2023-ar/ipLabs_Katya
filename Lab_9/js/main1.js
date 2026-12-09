function testScope() {
if (true) {
var x = 5;
let y = 10;
const z = 15;
}

console.log(x); // 5
console.log(y); // ReferenceError-недоступна
console.log(z); // ReferenceError-недоступна
}

testScope();