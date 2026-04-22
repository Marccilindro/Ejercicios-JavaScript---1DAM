let readlineSync = require("readline-sync");

let frase1 = readlineSync.question("Introduce una frase ");
let frase2 = readlineSync.question("Introduce otra frase ");

if (frase1==frase2) {
    console.log("Las dos frases son iguales");
} else {
    console.log("Las frases no son iguales");
}