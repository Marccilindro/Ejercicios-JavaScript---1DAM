let readlineSync = require("readline-sync");

let edad1 = readlineSync.questionInt("Dime la edad de un hermano: ");
let edad2 = readlineSync.questionInt("Dime la edad del otro hermano: ");
let diferencia;

function diferenciaEdad(edad1, edad2) {

    if (edad1 < edad2) {
        diferencia = edad2 - edad1;
        console.log("La diferencia de edad es ", diferencia);
    } else {
        diferencia = edad1 - edad2;
        console.log("La diferencia de edad es ", diferencia);
    }
}

diferenciaEdad(edad1, edad2);