let readlineSync = require("readline-sync");

let lado1 = readlineSync.question("Introduce la medida del primer lado: ");
let lado2 = readlineSync.question("Introduce la medida del segundo lado: ");
let lado3 = readlineSync.question("Introduce la medida del tercer lado: ");


function comprobarTipo(lado1, lado2, lado3) {

    if (lado1 == lado2 == lado3) {
        console.log("El triangulo es Equilatero");
        return false;
    } else if (lado1 == lado2 | lado1 == lado3 | lado2 == lado3) {
        console.log("El triangulo es Isosceles");
        return false;
    }else{
        console.log("El triangulo es Escaleno");
        return false;
    }
    return true;
}


comprobarTipo(lado1, lado2, lado3);