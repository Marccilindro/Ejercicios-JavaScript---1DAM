
const fs = require("fs");



let lista = [];

/**
 * Muestra el menú principal
 */
function mostrarMenu() {
    console.log("\n===== LISTA DE ESPERA - FLORIDA'S HOLLYWOOD =====");
    console.log("1) Agregar nuevo cliente");
    console.log("2) Siguiente cliente ocupa mesa");
    console.log("3) Borrar cliente impaciente");
    console.log("4) Ver turno de cliente");
    console.log("5) Ver estado de la lista de espera");
    console.log("6) Guardar la lista de espera");
    console.log("7) Recuperar la lista de espera");
    console.log("8) Salir");
}

/**
 * Pide un nombre al usuario y lo normaliza
 * @returns {string}
 */
function pedirNombre() {
    let nombre = prompt("Introduce el nombre del cliente: ");
    return nombre.trim().toLowerCase();
}

/**
 * Agrega un cliente a la lista si no existe
 */
function agregarCliente() {
    let nombre = pedirNombre();

    if (nombre === "") {
        console.log("No se puede agregar un nombre vacío.");
        return;
    }

    if (lista.includes(nombre)) {
        console.log("El cliente ya está en la lista.");
    } else {
        lista.push(nombre);
        console.log("Cliente agregado correctamente.");
    }
}

/**
 * Atiende al siguiente cliente de la lista
 */
function siguienteCliente() {
    if (lista.length === 0) {
        console.log("La lista está vacía.");
        return;
    }

    let cliente = lista.shift();
    console.log(`El cliente ${cliente} debe ocupar la mesa.`);
}

/**
 * Elimina un cliente impaciente de la lista
 */
function borrarCliente() {
    let nombre = pedirNombre();

    let index = lista.indexOf(nombre);

    if (index === -1) {
        console.log("El cliente no está en la lista.");
    } else {
        lista.splice(index, 1);
        console.log("Cliente eliminado correctamente.");
    }
}

/**
 * Muestra la posición de un cliente
 */
function verTurno() {
    if (lista.length === 0) {
        console.log("La lista está vacía.");
        return;
    }

    let nombre = pedirNombre();
    let index = lista.indexOf(nombre);

    if (index === -1) {
        console.log("El cliente no está en la lista.");
    } else {
        console.log(`${nombre} está en la posición ${index + 1}`);
    }
}

/**
 * Muestra el estado de la lista de espera
 */
function verLista() {
    console.log("\nEstado actual de la lista:");
    console.log(lista);
}

/**
 * Guarda la lista en archivo listado.txt
 */
function guardarLista() {
    try {
        if (lista.length === 0) {
            console.log("No se puede guardar una lista vacía.");
            return;
        }

        fs.writeFileSync("listado.txt", lista.join("\n"));
        console.log("Lista guardada correctamente.");
    } catch (error) {
        console.log("Error al guardar la lista.");
    }
}

/**
 * Recupera la lista desde listado.txt
 */
function recuperarLista() {
    try {
        if (!fs.existsSync("listado.txt")) {
            console.log("No existe el archivo listado.txt");
            return;
        }

        let contenido = fs.readFileSync("listado.txt", "utf8");
        lista = contenido.split("\n").map(n => n.trim().toLowerCase());

        console.log("Lista cargada correctamente.");
        verLista();
    } catch (error) {
        console.log("Error al recuperar la lista.");
    }
}

// ---------------------------------------------------------
// BUCLE PRINCIPAL DEL PROGRAMA
// ---------------------------------------------------------

let opcion = 0;

while (opcion !== 8) {
    mostrarMenu();
    opcion = Number(prompt("Selecciona una opción: "));

    switch (opcion) {
        case 1: agregarCliente(); break;
        case 2: siguienteCliente(); break;
        case 3: borrarCliente(); break;
        case 4: verTurno(); break;
        case 5: verLista(); break;
        case 6: guardarLista(); break;
        case 7: recuperarLista(); break;
        case 8: console.log("Saliendo del programa..."); break;
        default: console.log("Opción no válida.");
    }
}
