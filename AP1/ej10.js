let readlineSync = require("readline-sync");

let CD = 700/1000; //Pasar MB a GBS

let HD = readlineSync.question("Cuanto espacio tiene tu HD(GB)");

let Cds = HD/CD 

console.log("Necesitas, " +Math.trunc(Number(Cds)), "CDs");