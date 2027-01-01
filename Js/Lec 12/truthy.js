const userEmail = "h@hitesh.ai";

if (userEmail) {
    console.log("Got user email");
}
else {
    console.log("Dont't have user email");
}

// Falsy Values
// false, 0, -0, BigInt 0n, "", null, undefined, Nan

// Some Truthy Values
// "0", 'false', " ", [], {}, function(){}

if(userEmail.length === 0) {
    console.log("Array is empty");
}

const emptyObj = {}

if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}

// Nullish Coalescing Operator (??): null & undefined

let val1, val2, val3, val4;
val1 = 5 ?? 10
val2 = null ?? 10
val3 = undefined ?? 20
val4 = null ?? 10 ?? 20

console.log(val1);
console.log(val2);
console.log(val3);
console.log(val4);

// Ternary Operator

// SYNTAX:
// condition ? expressionIfTrue : expressionIfFalse

const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("Less than 80") : console.log("more than 80");

