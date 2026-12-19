let score = 200;
console.log(score);
console.log(typeof score);

let NewScore = new Number(score);
console.log(NewScore);
console.log(typeof NewScore);

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++NUMBER METHODS+++++++++++++++++++++++++++++++++++++++++++++++++++++++++

let num = 300;

console.log(num.toString());
console.log(num.toString.length);
console.log(num.toFixed(2))
console.log(num.toPrecision(2));


let amount = 1000000;

console.log(amount.toLocaleString('en-US'));     // toLocaleString  =  By default, toLocaleString() uses your system/browser's default locale
console.log(amount.toLocaleString('en-IN'));

let a = 2499.567;

console.log(a.toFixed(1));
console.log(a.toPrecision(2));
console.log(a.toPrecision(4));
console.log(a.toPrecision(5));

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ NUMBER PROPERTIES +++++++++++++++++++++++++++++++++++++++++++++++++++++

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.POSITIVE_INFINITY);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.NaN);
console.log(Number.EPSILON);

