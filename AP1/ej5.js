let readlineSync = require("readline-sync");

let caracter = readlineSync.question("Dame un caracter ");

if (caracter>='A' && caracter<='Z' ) { // esta entre la A y la Z
    console.log("El caracter ," +caracter ,"es mayusucula");
}else {
    console.log("El caracter ," +caracter ,"no es mayusucula");
}

