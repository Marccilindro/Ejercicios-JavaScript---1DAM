let readlineSync = require("readline-sync");

let num1 = readlineSync.questionInt("Dame el primer numero: ");
let num2 = readlineSync.questionInt("Dame el segundo numero: ");
let resultado;

function calculaProducto(num1, num2) {

    let valor = 0; // variable acumulador
    for (let i = 1; i <= num1; i++) {
        valor = valor + num2  // sumo o acumulo num1 veces el num2
    }
    return valor;
}

/* FUNCION 2: Esta función realiza el cálculo y visualiza el resultado.
Es la que se pide en el enunciado */
function visualizaProducto(num1, num2) {

    let valor = 0;
    for (let i = 1; i <= num1; i++) {
        valor = valor + num2  // sumo o acumulo num1 veces el num2
    }
    console.log('Resultado: ' + valor); 
}

calculaProducto(num1, num2);
visualizaProducto(num1, num2);