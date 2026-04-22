let readlineSync = require("readline-sync");

let caracter = readlineSync.question("Dame un caracter: ");

function tipoCaracter(caracter) {

    do {
        if (caracter >= 0 && caracter <= 9) {
            console.log(caracter, "es un digito");
            return false;
        }
        if (caracter >= 'a' && caracter <= 'z') {
            console.log(caracter, "es una letra");
            return false;
        }
        if (caracter >= 'A' && caracter <= 'Z') {
            console.log(caracter, "es una letra");
            return false;
        }
    } while (caracter != '.');
    return true;
}

tipoCaracter(caracter);
