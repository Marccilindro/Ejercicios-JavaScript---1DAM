
let nombre = ["Marco", "Javi", "Hector", "Ismail"];
let salario = [1000, 1500, 2000, 2500];

for (let i = 0; i < nombre.length; i++) {
    if (i % 2 == 0)
        salario[i] = salario[i] * 1.25;
}

for (let i = 0; i < nombre.length; i++) {
    console.log(nombre[i], "cobra", salario[i], "euros");
}