let readlineSync = require("readline-sync");

let lado1 = readlineSync.question("Cual es el primer lado ");
let lado2 = readlineSync.question("Cual es el segundo lado ");
let lado3 = readlineSync.question("Cual es el tercer lado ");

if (lado1 == lado2 && lado2 == lado3) {
    console.log("El triangulo es equilatero");
}else if (lado1 == lado2 || lado1 == lado3 || lado2 == lado3) {
    console.log("El triangulo es isosceles");
}else{
    console.log("El trianguloe es escaleno");
}
