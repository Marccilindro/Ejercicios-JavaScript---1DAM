// Calcular perimetro y area de un circulo
let radio = 30;
//const pi = 3.1415;
let perimetro = 2 * Math.PI * radio;
let area = Math.PI * Math.pow(radio, 2); //Math.pow = **
console.clear();  //Barrida de pantalla
console.log("Area y perimetro de un circulo de radio 30:\n");
console.log("\tEl perimetro es ",Number(Math.trunc(perimetro)));
console.log("\tEl area es ",Number(Math.round(area)));


// \n hace la funcion de intro dejando una linea y \t hace la funcion de tabulador
//Math.pow sirve para elevar numeros 
//Math.trunc sirve para hacer truncamiento
//Math.round sirve para redondear