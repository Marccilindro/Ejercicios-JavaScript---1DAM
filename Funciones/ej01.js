const readlineSync = require("readline-sync");

function suma(valor1, valor2) {
    let resultado;
    resultado = valor1 + valor2;
    console.log("El resultado es: ", resultado);
    return resultado;
}

let numero1 = readlineSync.questionInt("Dame el primer numero: ");
let numero2 = readlineSync.questionInt("Dame el segundo numero: ");

let resultado = suma(numero1, numero2);
