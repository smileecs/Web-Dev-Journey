// for in

const myObject = {
    js: 'JavaScript',
    py: 'Python',
    rb: 'Ruby',
    java: 'Java'
}

for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);
}


let myArray = ["js", "py", "rb", "java"];

for (const key in myArray){
    console.log(myArray[key]);
}

