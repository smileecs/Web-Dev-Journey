// var c = 300; 

// {}              //Scope

let a =300;
if(true){
    let a = 10;
    const b = 20;
    console.log("INNER: ", a);
}


console.log(a);
// console.log(b);
// console.log(c);

// NESTED SCOPE

function one(){
    const username = "Ram";

    function two(){
        const website = "Youtube";
        console.log(username);
    }
    // console.log(website);

    two();
}

// one();

if(true){
    const username = "hitesh";

    if(username === "hitesh") {
        const website = " Youtube";
        console.log(username + website);
    }

    // console.log(website);
}

// console.log(username);

// +++++++++++++++++++++++++++++++++ INTERESTING ++++++++++++++++++++++++++++++++++

console.log(addone(5));

function addone(num){
    return num + 1;
}


// addTwo(5);                ReferenceError

const addTwo = function(num){
    return num + 2;
};

console.log(addTwo(5));