let readlineSync = require("readline-sync");

let numero = readlineSync.questionFloat("Dame un numero ");

if (numero%10 == 0) {
    console.log("El numero es multiplo de 10");
} else {
    console.log("El numero no es multiplo de 10");
}