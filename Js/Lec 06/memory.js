// Stack Memory( Primitive ) and  Heap Memory( Non-Primitive )

let myYoutubename = "hiteshchoudharydotcom";

let anothername = myYoutubename;
anothername = "chaiaurcode";

console.log(myYoutubename);
console.log(anothername);

let user1 ={
    email: "user@google.com",
    upi: "user@byl"
}

let user2 = user1;

user2.email = "hitesh@google.com";

console.log(user1.email);
console.log(user2.email);