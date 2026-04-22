
function describePersona(p) {
    console.log("Te llamas",p.nombre,"y tienes",p.edad,"años");
    p.casado = true;

}

let persona = {
    nombre: "Marco",
    ape1: "Gomez",
    ape2: "Sanchez",
    edad: 18,
    estatura: 1.80,
    casado: false
}

describePersona(persona);
console.log(persona);