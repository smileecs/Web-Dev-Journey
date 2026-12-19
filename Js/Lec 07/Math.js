//  ++++++++++++++++++++++++++++++++++++++++++++++++ MATH METHODS +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

console.log(Math.abs(-10));
console.log(Math.round(45.6));
console.log(Math.ceil(45.2));
console.log(Math.floor(45.9));
console.log(Math.min(20,26,28,2));
console.log(Math.max(25,38,1,89));
console.log(Math.random());             // returns a random decimal number from 0(inclusive) upto , but not including 1.

// ++++++++++++++++++++++++++++++++++++++++++++++++++ Math.random() tricks ++++++++++++++++++++++++++++++++++++++++++++++++++++++

console.log(Math.random()*10);
console.log(Math.random()*10 +1);

const min = 10;
const max = 20;

const randomValue = Math.floor(Math.random()*(max-min+1) + min);
console.log(randomValue);

