let readlineSync = require("readline-sync");

let num = readlineSync.questionInt("Dame un numero: ");

function esPar(num) {

    if (num % 2 == 0) {
        console.log("El numero es par");
        return true;
    } else {
        console.log("El numero es impar")
        return false;
    }
}

esPar(num);