let readlineSync = require("readline-sync");

let num = readlineSync.questionInt("Dame un numero: ");

function primo(num) {
    if (num == 1 | num == 2){
        return true;
    }
}