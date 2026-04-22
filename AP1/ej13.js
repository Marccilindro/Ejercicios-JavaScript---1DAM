let readlineSync = require("readline-sync");
let horaValida = true;
let mensajeError = '';

let hora = readlineSync.question("Introduce una hora ");
let min = readlineSync.question("Introduce un minuto ");
let seg = readlineSync.question("Introduce un segundo ");

if (hora <0 || hora>=24) {
    mensajeError = 'La hora introducida es incorrecta';
    horaValida = false;
}

if (min <0 || min >59) {
    mensajeError += 'Los minutos introducidos son incorrectos';
    horaValida = false;
}

if (seg <0 || seg >59) {
    mensajeError += 'Los segundos introducidos son incorrectos';
    horaValida = false;
}
   
if (horaValida == false) {
    console.log(mensajeError);
} else {
        console.log("Son las ", hora, min, seg);
}