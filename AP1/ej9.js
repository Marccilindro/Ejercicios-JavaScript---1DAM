let readlineSync = require("readline-sync");

let num1 = readlineSync.questionFloat("Dame un valor ");
let num2 = readlineSync.questionFloat("Dame otro valor ");

if (num2 == 0) {
    console.log("Elije otro valor");
} else {
    resultado = Number(num1) / Number(num2);
    console.log("El resultado es " + Number(resultado));
}




