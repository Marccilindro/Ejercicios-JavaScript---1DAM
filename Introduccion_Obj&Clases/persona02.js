
let p1 = {
    nombre: "Juan",
    edad: 20,
}

let p2 = {
    nombre: "Ana",
    edad: 45,
}

let p3 = {
    nombre: "Pedro",
    edad: 34,
}


let personas = [p1, p2, p3]

/*for (let i = 0; i < personas.length; i++) {
    console.log("Se llama", personas[i].nombre, "y tiene", personas[i].edad, "años");
}*/

for (let elem of personas) {  //Para cada elemento de personas...
    console.log("Se llama", elem.nombre, "y tiene", elem.edad, "años")
}