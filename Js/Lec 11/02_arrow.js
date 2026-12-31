const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username} , Welcome to Website`);
        console.log(this);
    }
}

user.welcomeMessage();
user.username = "Sam";
user.welcomeMessage();

console.log(this);

function chai(){
    let username = "hitesh";
    console.log(this.username);
}

chai();

const chai2 = () => {
    let username = "hitesh";
    console.log(this);
}

chai2();

const add = (num1 , num2) => {
    return num1 + num2;              // EXPLICIT RETURN
}

console.log(add(3,4));


const addOne = (num1 , num2) =>  num1 + num2;       // IMPLICIT RETURN

const addTwo = (num1 , num2) =>  (num1 + num2)
console.log(addTwo(3,4));

const addThree = (num1 , num2, num3) =>  ({ username: "hitesh"})

console.log(addThree(3,4,5));

// const myArray = [2, 5, 3, 7, 8];

// myArray.forEach()