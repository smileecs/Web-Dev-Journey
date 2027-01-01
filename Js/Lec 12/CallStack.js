 let val1 = 10;
 let val2 = 20;
 
 function addNum(num1 , num2){
    let total = num1 + num2;
    return total;
 }

 let result1 = addNum(val1 , val2);
 let result2 = addNum(10 , 2);

 //Call Stack (LIFO) - Last In First Out

 //Example 1:

 function one(){
    console.log(1);
}

function two(){
    console.log(2);
}

function three(){
    console.log(3);
}

one();
two();
three();



// Example 2:

function one(){
    console.log(1);
    two();
}

function two(){
    console.log(2);
    three();
}

function three(){
    console.log(3);
}

one();
two();
three();