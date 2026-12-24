// const tinderUser = new Object();               // SINGLETON OBJECT
const tinderUser = {};                           // NON-SINGLETON OBJECT

tinderUser.id = "123abc";
tinderUser.name = "Sammay";
tinderUser.isLoggedIn = false;

console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "Choudhary"
        }
    }
}

console.log(regularUser);
console.log(regularUser.fullname);
console.log(regularUser.fullname.userfullname);
console.log(regularUser.fullname.userfullname.firstname);
console.log(regularUser.fullname.userfullname.lastname);

const obj1 = {1: "a", 2: "b"};
const obj2 = {3: "c", 4: "d"};

// const obj3 = {obj1 , obj2};
// const obj3 = Object.assign({},obj1 , obj2);   // Object.assign(target,source);        => SYNTAX
// console.log(obj3);

const obj3 = {...obj1,...obj2};
console.log(obj3);

const users=[
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 2,
        email: "i@gmail.com"
    },
    {
        id: 3,
        email: "j@gmail.com"
    },
    {
        id: 4,
        email: "k@gmail.com"
    },
]

users[1].email;
console.log(tinderUser);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
console.log(typeof Object.keys(tinderUser));
console.log(typeof Object.values(tinderUser));

console.log(tinderUser.hasOwnProperty('isLoggedIn'));

