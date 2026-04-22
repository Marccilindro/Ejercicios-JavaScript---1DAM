//Inclusion de librerias
const readlineSync = require("readline-sync");

//Funciones
function sonValidos(n1, n2, n3) {

    if (n1 == n2 || n1 == n3 || n2 == n3) {
        return false;
    }
    return true;
}

function calculaMayor(n1, n2, n3) {

    if (n1 > n2 && n1 > n3) return n1;
    else if (n2 > n3) return n2;
    else return n3;
}

//Programa Principal
let num1 = readlineSync.questionInt("Dame el primer numero: ");
let num2 = readlineSync.questionInt("Dame el segundo numero: ");
let num3 = readlineSync.questionInt("Dame el tercer numero: ");
let mayor;

if (sonValidos(num1, num2, num3)) {
    //Calcular el mayor
    mayor = calculaMayor(num1, num2, num3);
    console.log("El mayor es: ", mayor);

} else {
    console.log("Numeros no validos");
}