// if

const isUserLoggedIn = true;
const temperature = 10;

if (temperature < 50) {
    console.log("less than 50");
}
// console.log("temperature is greater than 50");

// if else

if (temperature === 50) {
    console.log("less than 50");
} else {
    console.log("temperature is greater than 50");
}

// Scope

const score = 200;

if (score > 100){
    const power = 'fly';
    console.log(`User power: ${power}`);
}

// console.log(`User power: ${power}`); // ReferenceError: power is not defined

// Shorthand if else

const balance = 1000;

if (balance > 500) console.log("test");

// Nesting

if (balance < 500){
    console.log("less than 500");
}
else if (balance < 750){
    console.log("less than 750");
}
else if(balance === 1000){
    console.log("balance is 1000");
}
else{
    console.log("less than 1200");
}



const userLoggedIn = true;
const debitCard = true;
const LoggedInFromGoogle = false;
const LoggedInFromEmail = true;

if (userLoggedIn && debitCard){
    console.log("Allow to buy course");
}

if (LoggedInFromGoogle || LoggedInFromEmail){
    console.log("User Logged in");
}