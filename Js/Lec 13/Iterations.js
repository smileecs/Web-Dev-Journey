// for

for (let i = 0; i <= 10; i++){
    const element = i;
    if(element == 5){
        console.log("5 is best number");
    }
    console.log(element);
}

for (let i = 0; i <= 8; i++){
    console.log(`Outer loop value: ${i}`);
    for(let j = 0; j < 10; j++){
        // console.log(`Inner loop value: ${j} and inner loop ${i}`);
        console.log(i + '*' + j + '=' + (i*j));
    }
}

let myArray = ["Black Widow", "Captain America", "Iron Man", "Dr Strange"];

for (let index = 0; index < myArray.length; index++){
    const element = myArray[index];
    console.log(element);
}



// break and continue

for (let i =0; i <= 20; i++){
    if(i == 10){
        console.log("Breaking the loop");
        break;
    }

    console.log(`Value of i is: ${i}`);
}


for (let j =0; j <= 20; j++){
    if(j == 10){
        console.log("Skipping iteration");
        continue;
    }

    console.log(`Value of j is: ${j}`);
}


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ PRACTICE +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


// Print Numbers

for(i = 1; i <= 10; i++) {
    const element = i;
    console.log(element);
}

// Even Numbers

for(i = 1; i <= 50; i++) {
    if(i % 2 == 0){
        console.log(i);
    }
}

// Sum Of Numbers


let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log(`Sum of numbers from 1 to 10 is: ${sum}`);

// Multiplication Table of 7

for(let i = 7; i<= 7; i++){
    for(let j = 0; j<=10; j++){
        console.log(`${i} * ${j} = ${i*j}`);
    }
}

// Odd and Even Numbers

for(let i = 1; i <= 20; i++){
    if(i % 2 == 0){
        console.log(`${i} is an Even Number`);
    } else {
        console.log(`${i} is an Odd Number`);
    }
}

// Find a number using break

for (let i = 1; i <= 20; i++) {

    if (i === 12) {
        console.log("Number found");
        break;
    }

    console.log(i);
}

// Skip numbers using continue

for(i = 1; i <= 15; i++) {
    if(i === 8) {
        console.log("Skipping Number 8");
        continue;
    }
    console.log(i);
}

// Skip multiples of 3

for ( let i = 3; i <= 30; i++) {
    if(i % 3 === 0) {
        continue;
    }
    console.log(i);
}

// Break and continue together

for (i = 1; i <= 20; i++){
    if(i % 2 === 0){
        continue;
    }
    if(i === 15){
        break;
    }
    console.log(i);
}

// Find the first number divisible by both 5 and 7

for(let i = 1; i <= 100; i++){
    if(i % 5 === 0 && i % 7 === 0){
        console.log(`The first number divisible by both 5 and 7 is: ${i}`);
        break;
    }
}