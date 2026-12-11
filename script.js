/* ========== FORMULARIO DE GUSTOS ========== */
// El script se carga al final del HTML, cuando los elementos ya existen.
const form = document.getElementById("formularioGustos");
const mensajeFormulario = document.getElementById("mensajeFormulario");
form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    if (!nombre) {
        alert("Escribe tu nombre.");
        document.getElementById("nombre").focus();
        return;
    }
    const tema = document.getElementById("tema").value;
    const pasatiempos = Array.from(form.querySelectorAll('input[name="pasatiempos"]:checked')).map(elemento => elemento.value);
    const cantante = form.querySelector('input[name="musica"]:checked');
    const recomendacion = document.getElementById("recomendacion").value.trim();
    mensajeFormulario.textContent = "¡Gracias por participar, " + nombre + "!\n" +
        "Tema favorito: " + tema + "\n" +
        "Pasatiempos: " + (pasatiempos.join(", ") || "Ninguno") + "\n" +
        "Cantante: " + (cantante ? cantante.value : "Sin seleccionar") + "\n" +
        "Recomendación: " + (recomendacion || "Sin recomendación");
    mensajeFormulario.hidden = false;
    alert("Gracias por participar, " + nombre + "!");
});
form.addEventListener("reset", function () {
    mensajeFormulario.textContent = "";
    mensajeFormulario.hidden = true;
});
/* ========== CARRITO DE COMPRAS ========== */
const tarjeta = document.getElementById("tarjetaProducto");
const seleccionar = document.getElementById("seleccionarProducto");
const retirar = document.getElementById("retirarProducto");
const mensaje = document.getElementById("mensajeProducto");
const listaCarrito = document.getElementById("listaCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const carritoVacio = document.getElementById("carritoVacio");
const precioProducto = 1500;
function moneda(cantidad) {
    return cantidad.toLocaleString("es-MX", { style: "currency", currency: "MXN" });
}
function actualizarCarrito() {
    const cantidad = listaCarrito.children.length;
    contadorCarrito.textContent = cantidad;
    totalCarrito.textContent = moneda(cantidad * precioProducto);
    carritoVacio.hidden = cantidad !== 0;
    retirar.disabled = cantidad === 0;
    ["border", "border-success", "border-3", "shadow"].forEach(clase => tarjeta.classList.toggle(clase, cantidad > 0));
}
function mostrarMensajeProducto(texto, positivo) {
    mensaje.textContent = texto;
    mensaje.classList.toggle("text-success", positivo);
    mensaje.classList.toggle("text-danger", !positivo);
    mensaje.style.display = "block";
}
function agregarProducto() {
    const producto = document.createElement("li");
    producto.textContent = "Botellitas de colección - " + moneda(precioProducto);
    producto.classList.add("list-group-item", "list-group-item-success");
    listaCarrito.appendChild(producto);
    mostrarMensajeProducto("¡Producto agregado al carrito!", true);
    actualizarCarrito();
}
function retirarProducto() {
    const ultimoProducto = listaCarrito.lastElementChild;
    if (ultimoProducto) {
        ultimoProducto.remove();
        mostrarMensajeProducto("Producto retirado del carrito.", false);
    }
    actualizarCarrito();
}
seleccionar.addEventListener("click", agregarProducto);
retirar.addEventListener("click", retirarProducto);
actualizarCarrito();
/* ========== GALERÍA INTERACTIVA ========== */
const urlImagen = document.getElementById("urlImagen");
const agregarImagen = document.getElementById("agregarImagen");
const galeria = document.getElementById("contenedorGaleria");
const mensajeGaleria = document.getElementById("mensajeGaleria");
function agregarFoto() {
    const url = urlImagen.value.trim();
    // Solo se aceptan URLs HTTP o HTTPS.
    if (!url || !urlImagen.checkValidity() || !/^https?:\/\//i.test(url)) {
        alert("Escribe una URL válida de una imagen.");
        urlImagen.focus();
        return;
    }
    const columna = document.createElement("div");
    columna.classList.add("col");
    const imagen = document.createElement("img");
    imagen.alt = "Imagen de mi galería";
    imagen.classList.add("imagen-galeria", "shadow-sm");
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.classList.add("btn", "btn-outline-danger", "btn-sm", "mt-2");
    quitar.textContent = "Eliminar imagen";
    quitar.addEventListener("click", function () { columna.remove(); });
    imagen.addEventListener("error", function () {
        columna.remove();
        mensajeGaleria.textContent = "No se pudo cargar la imagen. Revisa la URL.";
    });
    imagen.addEventListener("load", function () {
        mensajeGaleria.textContent = "Imagen agregada correctamente.";
    });
    columna.appendChild(imagen);
    columna.appendChild(quitar);
    galeria.appendChild(columna);
    mensajeGaleria.textContent = "Cargando imagen…";
    imagen.src = url;
    urlImagen.value = "";
}
agregarImagen.addEventListener("click", agregarFoto);
urlImagen.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") { evento.preventDefault(); agregarFoto(); }
});
/* ========== LISTA INTERACTIVA DE PENDIENTES ========== */
const nuevaTarea = document.getElementById("nuevaTarea");
const agregarTarea = document.getElementById("agregarTarea");
const eliminarTarea = document.getElementById("eliminarTarea");
const listaTareas = document.getElementById("listaTareas");
let numeroTarea = 4;
function actualizarPendientes() {
    eliminarTarea.disabled = listaTareas.children.length === 0;
}
function agregarPendiente() {
    const texto = nuevaTarea.value.trim();
    if (!texto) { alert("Escribe un pendiente."); nuevaTarea.focus(); return; }
    const tarea = document.createElement("li");
    tarea.textContent = texto;
    tarea.id = "tarea" + numeroTarea++;
    tarea.classList.add("list-group-item", "list-group-item-success");
    listaTareas.appendChild(tarea);
    nuevaTarea.value = "";
    actualizarPendientes();
}
agregarTarea.addEventListener("click", agregarPendiente);
nuevaTarea.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") { evento.preventDefault(); agregarPendiente(); }
});
eliminarTarea.addEventListener("click", function () {
    const primeraTarea = listaTareas.firstElementChild;
    if (primeraTarea) primeraTarea.remove();
    actualizarPendientes();
});
actualizarPendientes();
/* ========== MENÚ RESPONSIVO ========== */
const menu = document.getElementById("menu");
document.querySelectorAll("#menu a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        if (window.innerWidth < 992 && menu.classList.contains("show") && typeof bootstrap !== "undefined") {
            bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
        }
    });
});
/* Si falla la imagen externa de Cars, usa la imagen local del cine. */
const imagenCars = document.getElementById("imagenCars");
function usarImagenLocal() { imagenCars.src = "img/cine.jpg"; }
imagenCars.addEventListener("error", usarImagenLocal, { once: true });
if (imagenCars.complete && imagenCars.naturalWidth === 0) {
    imagenCars.removeEventListener("error", usarImagenLocal);
    usarImagenLocal();
}
console.log("JavaScript conectado correctamente.");
