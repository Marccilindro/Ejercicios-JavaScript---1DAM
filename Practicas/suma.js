let readlineSync = require("readline-sync");

let valor1, valor2, resultado;

let nombre = readlineSync.questionNewPassword("Password: ");
valor1 = readlineSync.questionInt("Dame el primer numero: "); //question.Int pasa los numeros a enteros
valor2 = readlineSync.questionFloat("Dame el segundo numero: ");//question.Float deja los decimales, numeros reales.

resultado = valor1 + valor2

console.log("El resultado es ", Number(resultado));
readlineSync.keyInPause();