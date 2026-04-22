let readlineSync = require("readline-sync");

let num = readlineSync.questionInt("Dame un numero del 1-10: ");

function numRomano(num) {
    if (num == 1) {
        console.log("I")
    } else if (num == 2) {
        console.log("II")
    } else if (num == 3) {
        console.log("III")
    } else if (num == 4) {
        console.log("IV")
    } else if (num == 5) {
        console.log("V")
    } else if (num == 6) {
        console.log("VI")
    } else if (num == 7) {
        console.log("VII")
    } else if (num == 8) {
        console.log("VII")
    } else if (num == 9) {
        console.log("IX")
    } else {
        console.log("X")
    }

}

numRomano(num);