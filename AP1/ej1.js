let readlineSync = require("readline-sync");

let espacio;
let velocidad = readlineSync.questionFloat("A que velocidad va?(m/s) ");
let tiempo = readlineSync.questionFloat("Duarante cuanto tiempo esta en movimiento?(seg) ");
espacio = velocidad * tiempo;

console.log("La distancia recorrida en metros es ", espacio);
