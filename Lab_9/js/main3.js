const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }
// person = { name: "Alice", age: 25 }; // Ні, не спрацює: TypeError: Assignment to constant variable.

