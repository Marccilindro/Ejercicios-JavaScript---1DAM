let readlineSync = require("readline-sync");

let vocal = readlineSync.question("Dame una vocal ");

switch (vocal) {
    case "A" || "a":
        console.log("Es la primera vocal");
        break;

    case "E" || "e":
        console.log("Es la segunda vocal");
        break;

     case "I" || "i":
        console.log("Es la tercera vocal");
        break;

    case "O" || "o":
        console.log("Es la cuarta vocal");
        break;

    case "U" || "u":
        console.log("Es la quinta vocal");
        break;
}