let readlineSync = require("readline-sync");

let lista = [];

class Cliente {

    constructor(nombre, comen) {
        this.nombre = nombre.toUpperCase();
        if (comen <= 1) {
            this.comensales = 1;
        } else {
            this.comensales = comen;
        }
    }
}



function menu() {
    console.clear();
    console.log("LISTA ESPERA - Restaurante Florida's Hollywood");
    console.log("==============================================");
    console.log("1.Agregar nuevo cliente a la lista");
    console.log("2.Siguiente cliente ocupa mesa");
    console.log("3.Borrar cliente impaciente");
    console.log("4.Ver turno del cliente");
    console.log("5.Ver estado de la lista de espera");
    console.log("6.Guardar la lista de espera");
    console.log("7.Recuperar la lista de espera");
    console.log("8.Salir del programa");
}




function agregarLista() {
    console.clear();
    console.log("CREACION DE RESERVA DE CLIENTE: ");
    console.log("================================");
    let nombre = readlineSync.question("Indica el nombre del cliente: ");
    if (nombre == "") {
        readlineSync.keyInPause("El nombre del cliente no es valido");
        return;
    }

    if (lista.includes(nombre)) {
        console.log("El cliente ya está en la lista.");
    } else {
        lista.push(nombre);
    }

    let comen = readlineSync.questionInt("Comensales en la mesa: ");
    if (comen < 1) {
        readlineSync.keyInPause("El numero de comensales no es valido");
        return;
    }

    console.log(nombre.toUpperCase(), "ha hecho una reserva para", comen, "personas");
    readlineSync.keyInPause("Pulsa una tecla para poder continuar");
}


function visualizarLista() {
    console.clear();
    console.log("ESTADO DE LA LISTA DE ESPERA");
    console.log("=============================");
    if (lista.length > 0) {
        for (let i = 0; i < lista.length; i++){
            console.log('Reserva $(i+1) --> \tNombre $(lista[i]')
        }
        readlineSync.keyInPause();
    } else {
        readlineSync.keyInPause("No hay ningun cliente en lista de espera");
    }
}

let opcion = 0;
do {
    menu();
    opcion = readlineSync.questionInt("Elige una opcion entre las disponibles: ");
    switch (opcion) {
        case 1: agregarLista();
            break;
        case 2: ;
            break;
        case 3: ;
            break;
        case 4: ;
            break;
        case 5: visualizarLista();
            break;
        case 6: ;
            break;
        case 7: ;
            break;
        case 8: console.log("Saliendo del programa...");
            break;
        default: console.log("Opción no válida.");
    }
} while (opcion >= 1 | opcion <= 8)