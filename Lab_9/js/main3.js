const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";

console.log(person);


Object.freeze(person);

person.age = 40;
person.city = "London";

console.log(person);