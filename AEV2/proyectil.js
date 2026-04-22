let readlineSync = require("readline-sync");

let angulo = readlineSync.question("Introduce el angulo de tiro: ");
let Vo = readlineSync.question("Introduce la velocidad inicial del tiro: "); //Lo he llamado Vo por costumbre de hacer fisica en bachiller
let tiempo = 0.10;
const a = 40;
let x = (Vo * Math.cos(angulo) * tiempo);
let y = (Vo * Math.sin(angulo) * tiempo) - 1 / 2 * a * tiempo * tiempo;

function calculaCoordX(angulo, Vo, a) {
    tiempo = 0.10;
    let x = (Vo * Math.cos(angulo) * tiempo);
    let y = (Vo * Math.sin(angulo) * tiempo) - 1 / 2 * a * tiempo * tiempo;

    do {
        y = (Vo * Math.sin(angulo) * tiempo) - 1 / 2 * a * tiempo * tiempo;
        tiempo = tiempo + 0.10;
        x = (Vo * Math.cos(angulo) * tiempo);
        console.log(Number(tiempo.toFixed(3)), "seg", Number(x.toFixed(2)), "metros", Number(y.toFixed(2)), "metros");
    } while (y >= 0) //he añadido la cordenada Y ya que asi el bucle en el que calculo la coordenada X termina al mismo tiempo que la coordenada y
}


function calculaCoordY(angulo, Vo, a) {
    let y = (Vo * Math.sin(angulo) * tiempo) - 1 / 2 * a * tiempo * tiempo;
    tiempo = 0.10;
    do {
        y = (Vo * Math.sin(angulo) * tiempo) - 1 / 2 * a * tiempo * tiempo;
        tiempo = tiempo + 0.10;
    } while (y >= 0)
}

console.log("Tabla de lanzamiento para un tiro de inclinacion:", angulo, "radianes y", Vo, "m/s");
console.log("Inicio de lanzamiento");
console.log("==========================");
console.log("TIEMPO POSICION_X POSICION_Y");
console.log(calculaCoordX(angulo, Vo, a)),//Solo pongo Coord X ya que con este saco todos los valores en forma de tabla sin usar lo del tab
console.log("Fin de lanzamiento");
console.log("==========================");
console.log("Altura max:", x.toFixed(2), "m", "---", "Distancia max:", y.toFixed(2), "m", "---", "Tiempo total:", tiempo.toFixed(2), "seg");