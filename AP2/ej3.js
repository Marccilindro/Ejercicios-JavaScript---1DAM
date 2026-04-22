let readlineSync = require("readline-sync");

let num1 = readlineSync.questionInt("Dime un numero: ");
let num2 = readlineSync.questionInt("Dame el segundo numero: ");
let sol = 0;
let acumulador;

for (let i = 1; i <= num2; i++) {
    sol += num1;
}

console.log("El resultado de multiplicar", num1, "y", num2, "es", sol);