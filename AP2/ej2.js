let readlineSync = require("readline-sync");
let edad;
let mayor = 18;
let mayoredad = 0;
let menoredad = 0;


for (let i = 1; i <= 4; i++) {


    edad = readlineSync.questionInt("Dime la edad de una persona: ");
    if (edad >= mayor) {
        console.log("Es mayor de edad");
        mayoredad++;
    } else {
        console.log("Es menor de edad");
        menoredad++;
    }
}

console.log(mayoredad, "personas son mayores de edad");
console.log(menoredad, "personas son menores de edad");