let readlineSync = require("readline-sync");

let num1 = readlineSync.questionInt("Dame el primer numero: ");
let num2 = readlineSync.questionInt("Dame el segundo numero: ");
let suma;

function calculaSuma(num1, num2) {
    if (num1 % 2 == 0 && num2 % 2 == 0){
        suma = num1 + num2;
        console.log("El resultado de la suma es: ",suma);
    } else {
        console.log("Los valores introducidos son incorrectos");
    }
}

calculaSuma(num1, num2);