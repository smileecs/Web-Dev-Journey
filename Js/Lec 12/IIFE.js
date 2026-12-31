// Immediately Invoked Function Expressions (IIFE)

// NAMED IIFE

(function chai(){
    console.log(`DB CONNECTED`);
}) ();

( () => {
    console.log(`DB CONNECTED 2`);
}) ();


( (name) => {
    console.log(`DB CONNECTED 3 ${name}`);
}) ('hitesh');