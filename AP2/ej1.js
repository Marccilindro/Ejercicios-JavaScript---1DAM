let readlineSync = require("readline-sync");
let sueldo;
let sueldoMaximo = 0;
let promedio = 0;
let acumulador = 0;

for (let i = 1; i <= 5; i++) {
    sueldo = readlineSync.question("Dime el sueldo del " + i + " empleado: ");
    acumulador += Number(sueldo);
    if (sueldo > sueldoMaximo)
        sueldoMaximo = sueldo;
}

promedio = acumulador / 5;
console.log("El promedio de sueldos es :", Number(promedio.toFixed(2)));
console.log("El sueldo mas alto es: ", Number(sueldoMaximo));