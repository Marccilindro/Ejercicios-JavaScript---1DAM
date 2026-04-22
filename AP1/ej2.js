let readlineSync = require("readline-sync");

let nota1 = readlineSync.questionInt("Cual es la nota del primer examen: ");
let nota2 = readlineSync.questionInt("Cual es la nota del segundo examen: ");
let nota3 = readlineSync.questionInt("Cual es la nota del tercer examen: ");

let promedio = ((nota1+nota2+nota3)/3);

console.log("El promedio de tus examenes es: ", Number(promedio.toFixed(2)));
