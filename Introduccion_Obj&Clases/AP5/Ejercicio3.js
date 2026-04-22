let readlineSync = require("readline-sync");

class Persona {
    constructor(nombre, edad, sexo, peso, altura) {
        this.nombre = nombre;
        this.edad = edad;
        if (sexo == 'M' | sexo == 'm') {
            this.sexo = "Mujer";
        } else {
            this.sexo = "Hombre";
        }
        this.peso = peso;
        this.altura = altura;
        this.dni = this.generaNIF();
    }

    calcularIMC() {
        let imc = this.peso / (this.altura ** 2)

        if (imc < 18.5) {
            return "peso bajo";
        } else if (imc < 25) {
            return "peso normal";
        } else {
            return "sobrepeso";
        }
    }


    esMayorDeEdad() {
        if (this.edad > 18) {
            return false;
        } else {
            return true;
        }
    }


    comprobarSexo(dato) {
        if (dato == this.sexo) {
            console.log("El sexo introducido es correcto");
        } else {
            console.log("El sexo introducido es incorrecto");
        }
    }


    informa() {
        console.log("Nombre: ", nombre,     "DNI: ", this.dni);
        console.log("Edad: ", edad,         "Sexo: ", sexo);
        console.log("Peso: ", peso,         "Altura", altura);
    }


    generaNIF() {
        let digito;
        let tablaLetras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B',
            'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'];
        let pos;

        for (let i = 1; i <= 8; i++) {
            digito += Math.trunc(Math.random() * 10);
        }
        pos = Number(digito) % 23;
    }
}


let persona = new Persona();

do {
    nombre = readlineSync.question("Dime el nombre: ");
    edad = readlineSync.questionFloat("Dime la edad: ");
    sexo = readlineSync.question("Dime el sexo (H/M): ");
    peso = readlineSync.question("Dime el peso: ");
    altura = readlineSync.question("Dime la altura: ");

    persona.informa();
    persona.calcularIMC();
    persona.esMayorDeEdad();

} while (nombre = !"FINALIZAR");


