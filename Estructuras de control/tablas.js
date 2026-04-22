const readlineSync = require("readline-sync");


let tabla = readlineSync.question("Dime la tabla: ");

console.log("Tabla de multiplicar del", tabla);
for(let i=1; i <=10; i++){
    console.log(tabla, "x",i,"=",tabla*i);
}