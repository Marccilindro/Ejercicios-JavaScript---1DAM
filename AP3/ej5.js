let readlineSync = require("readline-sync");

let ganados = readlineSync.questionInt("Dime cuantos partidos han ganado: ");
let empatados = readlineSync.questionInt("Dime cuantos partidos han empatado: ");
let perdidos = readlineSync.questionInt("Dime cuantos partidos han perdido: ");
let puntos;


function calculaPuntos(g, e, p) {

    if (g) {
        puntos = 3 * g;
    }
    if (e) {
        puntos += e;
    }
    console.log("El equipo ha conseguido", puntos, "puntos");
}

calculaPuntos(ganados, empatados, perdidos);