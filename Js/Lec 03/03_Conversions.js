let score = "33abc";


console.log(typeof score);
console.log(typeof (score));

let valueInNumber = Number(score);
console.log(typeof valueInNumber);
console.log(valueInNumber);

let a = null;

console.log(typeof a);
console.log(typeof (a));

let b = Number(a);
console.log(typeof b);
console.log(b);

let c = undefined;
console.log(typeof c);
console.log(typeof (c));

let d = Number(c);
console.log(typeof d);
console.log(d);

let e = true;
console.log(typeof e);
console.log(typeof (e));

let f = Number(e);
console.log(typeof f);
console.log(f);

// "33" => 33
// "33abc" => NaN
// true => 1
// false => 0
// "Smile" => NaN
// null => 0
// undefined => NaN

let isLoggedIn = 1;
console.log(isLoggedIn);
console.log(typeof isLoggedIn);

let booleanIsLoggedIn = Boolean(isLoggedIn);
console.log(booleanIsLoggedIn);
console.log(typeof booleanIsLoggedIn);

let name = "John";
console.log(name);
console.log(typeof name);

let booleanName = Boolean(name);
console.log(booleanName);
console.log(typeof booleanName);

// "" => false
// "Name" => true
// " " => true
// 0 => false
// 1 => true
// -1 => true
// null => false
// undefined => false

let someNumber = 123;
console.log(someNumber);
console.log(typeof someNumber);

let stringNumber = String(someNumber);
console.log(stringNumber);
console.log(typeof stringNumber);

// null => "null"
// undefined => "undefined"
// null => "null"
// 123 => "123"
// true => "true"
