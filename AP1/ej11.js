let readlineSync = require("readline-sync");

let num1 = readlineSync.questionInt("Dame un numero ");
let num2 = readlineSync.questionInt("Dame otro numero ");
let num3 = readlineSync.questionInt("Dame el ultimo numero ");

if (num1 > (num2 && num3)) {
    console.log("El numero mas grande es ", +num1);
} else if (num2 > (num1 && num3)) {
    console.log("El numero mas grande es ", +num2);
} else {
    console.log("El numero mas grande es ", +num3);
}

/*let mayor = Math.max(num1,num2,num3);

console.log("El mayor es",mayor);*/