let readlineSync = require("readline-sync");

let num = readlineSync.questionInt("Dame un numero: ");

function esMultiplo(num) {

    if (num % 10 === 0) {
        console.log(num, "es multiplo de 10");
        return true;
    } else {
        console.log(num, "no es multiplo de 10");
        return false;
    }
}

esMultiplo(num);