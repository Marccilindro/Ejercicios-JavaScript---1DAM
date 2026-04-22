let readlineSync = require("readline-sync");

let mes = readlineSync.question("Introduce el numero de mes ");

if (mes <0 || mes>12) {
    console.log ("Introduce otro numero ");
} else {
    switch (mes) {
        case '1':
            console.log("Es Enero y el primer mes")
            break;
    
        case '2':
            console.log("Es Febrero y el segundo mes")
            break;
        
        case '3':
            console.log("Es Marzo y el tercer mes")
            break;
    
        case '4':
            console.log("Es Abril y el cuarto mes")
            break;

        case '5':
            console,log("Es Mayo y el quinto mes")
            break;
    
        case '6':
            console,log("Es Junio y el sexto mes ")
            break;

        case '7':
            console.log("Es Julio y el septimo mes")
            break;
    
        case '8':
            console.log("Es Agosoto y el octvo mes")
            break;

        case '9':
            console.log("Es Septiembre y el noveno mes")
            break;
    
        case '10':
            console.log("Es Octubre y el decimo mes")
            break;

        case '11':
            console.log("Es Noviembre y el oncveavo mes")
            break;
    
        case '12':
            console.log("Es Diciembre y el ultimo mes")
            break;
    }
}