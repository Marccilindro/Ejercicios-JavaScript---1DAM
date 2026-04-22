let readlineSync = require("readline-sync");

let caracter1 = readlineSync.question("Dame un caracter ");
let caracter2 = readlineSync.question("Dame otro caracter ");

if (caracter1.length != 1 || caracter2.lenght != 1) {
    console.log("Los caracteres introducidos son incorrectos");
} else if (caracter1.length == 1 && caracter2.length == 1) {
    ((caracter1 >= 'a' && caracter1 <= 'z') && (caracter2 >= 'a' && caracter2 <= 'z'));
    console.log("Los dos caracteres son minuscula");
} else {
    console.log("Lod dos caracteres no son minsucula");
}
