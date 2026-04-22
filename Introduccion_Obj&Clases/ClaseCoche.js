
//Clase Coche
class Coche {
    constructor(marca, tipo, puertas) {
        this.marca = marca;
        this.tipo = tipo;
        this.puertas = puertas;
        this.fechaCreacion = this.fechaActual();
        this.enMarcha = false;
        this.capacidad = 100;
        this.deposito = this.cargaInicio();
    }

    fechaActual() {
        let fecha = new Date();
        return fecha = fecha.getDate() + "/" + (fecha.getMonth() + 1) + "/" + fecha.getFullYear();
    }

    cargaInicio() {
        let valor = Math.trunc((Math.random() * 5) + 5);
        return valor;
    }

    encenderCoche() {
        if (this.enMarcha)
            console.log("\nEl coche ya esta arrancado");
        else
            this.enMarcha = true;
    }

    apagarCoche() {
        if (!this.enMarcha)
            console.log("\nEl coche ya esta apagado")
        else
            this.enMarcha = false;
    }

    echarCombustible(relleno) {
        if (this.deposito + relleno > this.capacidad) {
            console.log("No puedes repostar, excede la capacidad del deposito")
        } else {
            this.deposito += relleno;
            console.log("Capacidad actual del deposito:", this.deposito);
        }
    }

    realizarViaje(gasto) {
        if (this.deposito < gasto) {
            console.log("\nNo hay gasolina suficiente para hacer el viaje");
        } else {
            this.deposito -= gasto;
            console.log("El viaje ha sido completado y te quedan", this.deposito, "litros");
        }

        if (!this.enMarcha) {
            console.log("El coche no esta arranacado, no puedes empezar el viaje")
        } else {
            this.enMarcha = true;
        }
    }
}


//Manipulacion de objetos de tipo coche
let c1 = new Coche("Seat", "Ateca", 5);
c1.echarCombustible(89);
c1.realizarViaje(50);
console.log(c1);
