// Singleton

// Object Literals

const mySym = Symbol("key1");

const JsUser = {
    name: "Ram",
    "full name": "Ram Kumar",
    [mySym]: "mykey1",                   // Symbol Syntax
    age: 18,
    location: "Jaipur",
    email: "ram@google.com",
    isLoggedIn: false,
    LastloginDays: ["Monday", "Saturday"]
}

console.log(JsUser.email);
console.log(JsUser["email"]);

// console.log(JsUser.full name)           WRONG
console.log(JsUser["full name"]);        //CORRECT

console.log(JsUser[mySym]);
console.log(typeof mySym);
console.log(typeof [mySym]);

JsUser.email = "ram@gmail.com";
// Object.freeze(JsUser);
JsUser.email = "ram@microsoft.com";
console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS User");
}

console.log(JsUser.greeting);
// console.log(JsUser.greeting());

JsUser.greetingTwo = function(){
    console.log(`Hello JS User, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());