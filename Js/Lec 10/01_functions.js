function sayMyName(){
   console.log("H");
   console.log("I");
   console.log("T");
   console.log("E");
   console.log("S");
   console.log("H"); 
}

// sayMyName  =>  Reference ; ()  =>  Execution

// sayMyName()

// function addTwoNumbers(number1, number2){

//     console.log(number1 + number2);

// }

// addTwoNumbers(3, "5");

function addTwoNumbers(number1, number2){

    // let result = number1 + number2;
    // return result;

    return number1 + number2;
}

// const result = addTwoNumbers(3, 5);

// console.log("Result: ", result);

function LoginUserMessage(username = "sam"){
    if(!username){                               //username === undefined
        console.log("Please enter a username");
        return;
    }
    return `${username} just Logged in`;
}

// console.log(LoginUserMessage("hitesh"));
// console.log(LoginUserMessage(""));
console.log(LoginUserMessage("Natasha"));




