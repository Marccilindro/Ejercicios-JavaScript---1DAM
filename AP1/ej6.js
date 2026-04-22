let readlineSync = require("readline-sync");

let edad1 = readlineSync.questionInt("Cual es la edad de un hermano ");
let edad2 = readlineSync.questionInt("Cual es la edad del otro hermano ");
let diferencia;

if (edad1>edad2) {
    console.log("El hermano mayor tiene," +edad1, "años");
    diferencia = Number(edad1) - Number(edad2);
    console.log("La diferencia son, " + diferencia ,"años");
} else {
    console.log("El hermano mayor tiene, " +edad2, "años");
    diferencia = Number(edad2) - Number(edad1);
    console.log("La diferencia son, " + diferencia ,"años");
}