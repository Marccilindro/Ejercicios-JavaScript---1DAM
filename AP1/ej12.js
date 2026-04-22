let readlineSync = require("readline-sync");

let num1 = readlineSync.question("Dame un numero ");
let num2 = readlineSync.question("Dame otro numero ");
let num3 = readlineSync.question("Dame el ultimo numero ");

if (num1 !=num2 && num1 !=num3 && num2 !=num3) {   
    let mayor = Math.max(num1,num2,num3);
    console.log("El numero mayor es ", mayor);
} else {
    console.log("Algun valor es igual a otro");
}

