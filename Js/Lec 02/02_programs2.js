// Practice 1: Change values

let name = "Ram";
let age = 18
let College = "Indo Global Colleges";

age = 20;

console.log(name);
console.log(age);
console.log(College);

// Practice 2: Check data types

let isStudent = true;
var state;
let salary = null;
let fruits = ["Mango", "Banana", "Orange", "Kiwi", "Grapes"];
let person = {
    name: "Ram",
    age: 20
}

console.log(typeof name);
console.log(typeof age);
console.log(typeof College);
console.log(typeof isStudent);
console.log(typeof state);
console.log(typeof salary);
console.log(typeof fruits);
console.log(typeof person);

// Practice 3: Array Operations

let Harvest = ["Mango", "Banana", "Orange", "Kiwi", "Grapes"];
console.log(Harvest[0]); // Mango
console.log(Harvest[4]); // Grapes
Harvest.push("Berries");
console.log(Harvest.length); // 6

// Practice 4: Object Operations

let personDetails = {
    name: "Ram",
    age: 20,
    college: "GMC",
    course: "B.tech"
};

console.log(personDetails.name);
console.log(personDetails.age);
console.log(personDetails.college);
console.log(personDetails.course);

// Bonus Challenge

let student = {
    name: "Sita",
    age: 20,
    course: "BCA"
};

let StudentNames = ["Ram", "Sita", "Gita"];

console.table([student, StudentNames]);