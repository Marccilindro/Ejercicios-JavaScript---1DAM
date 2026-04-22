let readlineSync = require("readline-sync");

let letra;
let continuar = true;

do {
    letra = readlineSync.question("Dime una letra: ");
    if (letra == 'X' || letra == 'x') {
        continuar = false;
    }
    
} while (continuar)