// "Hello" + "World"

const name = "Ram";
const repoCount = 50;


// console.log(name + repoCount + " Value ");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);     // String Interpolation

const gameName = new String('hiteshhc');          // String Declaration using new String()
console.log(gameName);

// STRING METHODS

let a = "JavaScript";

// LENGTH

console.log(a.length);

// toUpperCase();

console.log(a.toUpperCase());

// toLowerCase();

console.log(a.toLowerCase());

// slice();

console.log(a.slice(0,3));
console.log(a.slice(3,10));
console.log(a.slice(-5));

// charAt();

console.log(a.charAt(3));
console.log(a.charAt(0));

// indexOf();

console.log(a.indexOf("S"));

// includes();

console.log(a.includes("Java"));
console.log(a.includes("Python"));

let b = "      Smile    ";
console.log(b);

// trim();

console.log(b.trim());

// indexOf();

console.log(b.indexOf("m"));


let c = "Mango Mango Mango";

// replace();

console.log(c.replace("Mango","Apple"));

// replaceAll();

console.log(c.replaceAll("Mango","Apple"));

// split();

console.log(c.split(","));


// STRING IMMUTABILITY

let FullName = "smile";
FullName.toUpperCase();

console.log(FullName);

// Correct Way:
FullName = FullName.toUpperCase();
console.log(FullName);


// STRING PROTOTYPE

let city = "Punjab";

console.log(city.toUpperCase());
console.log(city.__proto__);



