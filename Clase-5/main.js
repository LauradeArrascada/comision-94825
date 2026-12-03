
let edad = Number(prompt('Ingrese su edad'));

// Clase para crear los distintos tipos de entradas
class Entrada {
    constructor(id, nombre, ubicacion, precio) {
        this.id = id;
        this.nombre = nombre;
        this.ubicacion = ubicacion;
        this.precio = precio;
    }

    // Método para calcular el importe total
    calcularTotal(cantidad) {
        return this.precio * cantidad;
    }
}

function verificarEdad(edad) {
    if (edad >= 18) {
        return true;
    } else {
        return false;
    }
}

// Función para mostrar las entradas
function mostrarEntradas(entradas) {
    for (let entrada of entradas) {
        console.log("Ubicación: " + entrada.nombre);
    }
}

const puedeComprar = (resultado) => {
    if (resultado === true) {
        console.log("Puede comprar entradas");

        // ARRAY DE ENTRADAS
        let entradas = [
            new Entrada(1, "Platea Media", "Sector A", 45000),
            new Entrada(2, "Platea Baja", "Sector B", 40000),
            new Entrada(3, "Campo", "Sector C", 30000),
            new Entrada(4, "Campo VIP", "Sector D", 60000),
            new Entrada(5, "Entrada General", "Sector E", 25000)
        ];

        // Agregamos al principio
        entradas.unshift(new Entrada(6, "Platea Alta", "Sector F", 50000));

        // Agregamos al final
        entradas.push(new Entrada(7, "Entrada con Cena", "Sector G", 70000));

        // Eliminamos la última entrada
        let eliminado = entradas.pop();
        console.log("Se ha eliminado el elemento: " + eliminado.nombre);

        // Modificamos Campo VIP con splice
        entradas.splice(4, 1, new Entrada(8, "Campo Preferencial", "Sector D", 55000));

        console.log("Lista definitiva:", entradas);

        // Mostramos las ubicaciones
        console.log("Seleccione ubicación:");
        mostrarEntradas(entradas);

        // Elegimos ubicación
        let ubicacionElegida = prompt("¿Qué ubicación querés elegir?");

        let nombresEntradas = entradas.map(entrada => entrada.nombre);

        // Validamos la ubicación
        if (nombresEntradas.includes(ubicacionElegida)) {
            console.log("Ubicación válida");

            let posicion = nombresEntradas.indexOf(ubicacionElegida);
            let entradaElegida = entradas[posicion];
            console.log("La ubicación está en la posición: " + posicion);

            let cantidadElegida = Number(prompt("¿Cuántas entradas querés de esta ubicación?"));

            console.log("Elegiste " + cantidadElegida + " entradas de " + ubicacionElegida);
            let total = entradaElegida.calcularTotal(cantidadElegida);

            console.log("El importe total es: $" + total);

        } else {
            console.log("La ubicación no existe");
        }

            } else {
            console.log("No puede comprar entradas");
        }
};

if (isNaN(edad)) {
    alert("Ingresá una edad válida");
} else {
    let resultado = verificarEdad(edad);
    puedeComprar(resultado);
}