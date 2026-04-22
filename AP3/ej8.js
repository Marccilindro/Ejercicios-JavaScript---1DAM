// function dameNumero() {
//     let numero = Math.random() * 49;
//     numero = numero + 1;
//     numero = Math.trunc(numero);
//     return numero;
// }

// let num;
// for (let i = 0; i <= 6; i++) {
//     num = dameNumero;
//     console.log(num);
// }

function dameNumero() {
    
    let valor = Math.random()*49; // obtenemos un número al azar entre 0 y 49 (con decimales)
    valor = valor + 1; // transformo el número para que esté entre 1 y 49 máximo (con decimales)
    valor = Math.trunc(valor); // obtengo la parte entera prescindiendo de los decimales.
    return valor;

    // de forma abreviada podría ser 
    // return (Math.trunc(Math.random()*49+1));
}

// Programa principal

let azar; // variable para almacenar cada número obtenido
for (num=1;num<=6;num++) {
    azar = dameNumero();
    console.log('Numero ' + num + ':' + azar);
}
