const accountID = 144553
let accEmail = "smile2345@gmail.com"
var accountPassword = "123456"
accountCity = "Jaipur"

// accountID = 2  //Not Allowed

accEmail = "hc@hc.com"
accountPassword = "91239"
accountCity = "Delhi"
let accountState;

// console.log(accountID);
// console.log(accEmail);
// console.log(accountPassword);
// console.log(accountCity);       //Allowed

console.table([accountID, accEmail, accountPassword, accountCity, accountState]);   // Shortcut to print all variables in a table format

/*
Prefer not to use var
Because of issue in block scope and functional scope
*/