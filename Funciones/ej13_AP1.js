let readlineSync = require("readline-sync");

let hora = readlineSync.question("Dime la hora: ");
let min = readlineSync.question("Dime los minutos: ");
let sec = readlineSync.question("Dime los segundos: ");

function valido(h, m, s) {

    if (h < 0 | h >= 24) {
        return false;
    }
    if (m < 0 | h >59) {
        return false;
    }
    if (s < 0 | s >59) {
        return false;
    }
    return true;
}


if (valido(hora, min, sec)) {
    console.log("La hora introducida es correcta");
} else {
    console.log("La hora introducida es incorrecta");
}