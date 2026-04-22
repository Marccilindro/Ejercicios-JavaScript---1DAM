class Perro {
    constructor(nombre, raza, talla) {
        this.nombre = nombre;
        this.raza = raza;
        this.talla = talla;
    }

    ladrar() {
        if (this.talla > 50) {
            console.log("Se llama " + this.nombre, "es un " + this.raza, "y hace Guauuu")
        } else {
            console.log("Se llama " + this.nombre, "es un " + this.raza, "y hace Buf Buf")
        }
    }
}

let perro1 = new Perro("Trasto", "Pug", 20);
perro1.ladrar()
