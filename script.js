// Cargamos el carrito y la biblioteca guardados
let carrito = [];
let biblioteca = [];

const carritoGuardado = localStorage.getItem("carrito");

if (carritoGuardado && carritoGuardado.startsWith("[")) {
    carrito = JSON.parse(carritoGuardado);
}

const bibliotecaGuardada = localStorage.getItem("biblioteca");

if (bibliotecaGuardada && bibliotecaGuardada.startsWith("[")) {
    biblioteca = JSON.parse(bibliotecaGuardada);
}


// MOSTRAR LOS JUEGOS COMPRADOS
function mostrarBiblioteca() {
    let lista = document.getElementById("listaBiblioteca");

    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    const bibliotecaSinRepetidos = [...new Set(biblioteca)];

    for (let i = 0; i < bibliotecaSinRepetidos.length; i++) {
        let elemento = document.createElement("li");
        elemento.textContent = bibliotecaSinRepetidos[i];
        lista.appendChild(elemento);
    }
}

mostrarBiblioteca();


// FUNCIÓN PARA AÑADIR UN JUEGO
function añadirCarrito(nombre, precio) {
    if (biblioteca.includes(nombre)) {
        alert("Este juego ya está en tu biblioteca. No se puede añadir al carrito.");
        return;
    }

    if (carrito.some(juego => juego.nombre === nombre)) {
        alert("Este juego ya está en el carrito.");
        return;
    }

    let juego = {
        nombre: nombre,
        precio: precio
    };

    carrito.push(juego);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}


// MOSTRAR EL CARRITO
function mostrarCarrito() {
    let lista = document.getElementById("listaCarrito");

    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        let juego = carrito[i];
        let elemento = document.createElement("li");

        elemento.textContent = juego.nombre + " - " + juego.precio + " €";
        lista.appendChild(elemento);

        total = total + juego.precio;
    }

    const totalElemento = document.getElementById("total");

    if (totalElemento) {
        totalElemento.textContent = total.toFixed(2);
    }
}

mostrarCarrito();


// PROCESAR COMPRA
function comprar() {
    if (carrito.length == 0) {
        alert("El carrito está vacío.");
        return;
    }

    const bibliotecaSinRepetidos = [...new Set(biblioteca)];

    if (carrito.every(juego => bibliotecaSinRepetidos.includes(juego.nombre))) {
        alert("Todos los juegos del carrito ya están en tu biblioteca. No se puede realizar la compra.");
        carrito = [];
        localStorage.removeItem("carrito");
        mostrarCarrito();
        return;
    }

    alert("Compra realizada correctamente.");

    for (let i = 0; i < carrito.length; i++) {
        if (!biblioteca.includes(carrito[i].nombre)) {
            biblioteca.push(carrito[i].nombre);
        }
    }

    localStorage.setItem("biblioteca", JSON.stringify(biblioteca));

    mostrarBiblioteca();

    // Vaciar carrito
    carrito = [];
    localStorage.removeItem("carrito");
    mostrarCarrito();
}
