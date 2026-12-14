// PRIMITIVE DATATYPES

// 7 types: String, Number, BigInt, Boolean, undefined, Symbol, null

const score = 100;
const scoreValue = 100.5;

const isLoggedIn = true;
const outsideTemp = null;
let userEmail;

const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id == anotherId);

const bigNumber = 34567890123456789012345678901234567890n;



// REFERENCE (NON-PRIMITIVE DATATYPES)

// Types: Object, Array, Function, Date, RegExp, Map, Set, WeakMap, WeakSet

const heros = ['Ironman', 'Spiderman', 'Thor', 'Hulk'];

let myObj = {
    name: 'John',
    age: 30,
    email: 'john@example.com'
}

let myFunc = function(){
    console.log("Hello World");
}

console.log(typeof myFunc)