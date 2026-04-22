let readlineSync = require("readline-sync");

let numero;
let acumulador = 0;
let par = 0;
let impar = 0;

do {
    numero = readlineSync.questionInt("Dime un numero: ");
    if (numero != 0) {
        acumulador ++;
    }
    
    if(numero % 2 == 0) {
        par++;
    } else {
        impar++;
    }

} while (numero != 0)

console.log("Se ha introducido ",acumulador, "numeros");
console.log(par, "numeros son par");
console.log(impar, "numeros son impar");