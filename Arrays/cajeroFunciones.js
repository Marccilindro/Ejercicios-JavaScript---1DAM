// Simulador de cajero automático que visualiza, incrementa y decrementa
// el saldo de una cuenta bancaria

// INCLUSIÓN DE LIBRERIAS
let readlinSync = require("readline-sync");

// **************************************
// FUNCIONES CREADAS
// **************************************

// Función que visualiza el menú y devuelve la opción elegida
function VerMenu() {
    let opcion;
    console.clear();
    console.log("Menú Principal");
    console.log("==============");
    console.log("1. Ver Saldo.");
    console.log("2. Realizar un depósito.");
    console.log("3. Retirar efectivo.");
    console.log("4. Salir de la aplicación.");
    opcion = readlinSync.questionInt("Elige una opcion: ");
    return opcion;
}

// Función que Visualiza el saldo de la cuenta en el cajero
// Recibe la cantidad existente en la cuenta y la visualiza. No devuelve nada.
function VerSaldo(cantidad) {
    console.log("El saldo actual es ",cantidad);
}

// Función que incrementa el saldo de la cuenta. Recibe el importe a ingresar
// y el saldo actual y lo incrementa devolviendo el saldo modificado. 
// En caso de que el importe sea negativo avisa de ello y lo devuelve sin
// modificar. En este caso, la función se encarga de visualizar los avisos.  
function incrementarSaldo(cantidad, saldoTotal) {
    if (cantidad <0) {
        console.log("No se puede incrementar el saldo. Cantidad negativa");
        return saldo;
    } else {
        saldoTotal += cantidad;
        console.log("Nuevo saldo actualizado:",saldoTotal);
    }
    return saldoTotal;
}

// Funcion que decrementa el saldo de la cuenta. Recibe el importe a reintegrar
// y el saldo actual de la cuenta y lo decrementa únicamente en el caso de que
// el importe sea positivo y superior al saldo existente. Devuelve el saldo modificado
// en caso quede se haya decrementado o el mismo saldo en caso contrario. 
// En este caso, la función se encarga de visualizar los avisos.
function decrementarSaldo(cantidad, saldoTotal) {
    if (cantidad < 0) {
        console.log("No es posible retirar un importe negativo.");
    } else if (cantidad > saldoTotal) {
        console.log("No es posible retirar un importe superior al saldo existente");
    } else {
        saldoTotal -= cantidad;  // Decrementamos el saldo.
        console.log("Nuevo saldo actualizado:",saldoTotal);
    }
    return saldoTotal;
}

// *************************************************************
// PROGRAMA PRINCIPAL con la lógica donde se produce la llamada
// a las funciones desarrolladas previamente
// *************************************************************
let respuesta;
let importe;
let saldo = 0;

do {
    // Muestro el menú y pido la opción
    respuesta = VerMenu();
    switch (respuesta) {
        case 1: // Ver saldo
            VerSaldo(saldo);
            break;
        case 2: // Realizamos un depósito
            importe = readlinSync.questionFloat("Importe del Ingreso: ");
            saldo = incrementarSaldo(importe, saldo);
            break;
        case 3: // Retirar efectivo
            importe = readlinSync.questionFloat("Importe del Reintegro: ");
            saldo = decrementarSaldo(importe, saldo);
            break;
        case 4: // Salir de la aplicación
            console.log("Fin de aplicación");
            break;
        default:
            console.log("Opción seleccionada es incorrecta");
    }
    readlinSync.keyInPause("Pulsa una tecla para continuar");
} while (respuesta != 4); 
