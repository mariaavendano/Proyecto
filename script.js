const formLibro = document.getElementById("formLibro");
const titulo = document.getElementById("titulo");
const autor = document.getElementById("autor");
const anio = document.getElementById("anio");
const genero = document.getElementById("genero");
const estado = document.getElementById("estado");
const buscar = document.getElementById("buscar");
const filtroGenero = document.getElementById("filtroGenero");
const contenedorLibros = document.getElementById("contenedorLibros");

let libros = JSON.parse(localStorage.getItem("libros")) || [];

function guardarLocalStorage() {
localStorage.setItem("libros", JSON.stringify(libros));
}

function mostrarLibros() {
contenedorLibros.innerHTML = "";

const textoBusqueda = buscar.value.toLowerCase();
const generoSeleccionado = filtroGenero.value;

const librosFiltrados = libros.filter(libro => {
const coincideTitulo = libro.titulo.toLowerCase().includes(textoBusqueda);
const coincideGenero = generoSeleccionado === "Todos" || libro.genero === generoSeleccionado;
return coincideTitulo && coincideGenero;
});

if (librosFiltrados.length === 0) {
contenedorLibros.innerHTML = "<p>No hay libros registrados.</p>";
return;
}

librosFiltrados.forEach((libro, index) => {
const tarjeta = document.createElement("div");
tarjeta.classList.add("tarjeta");

tarjeta.innerHTML = `
<h3>${libro.titulo}</h3>
<p><strong>Autor:</strong> ${libro.autor}</p>
<p><strong>Año:</strong> ${libro.anio}</p>
<p><strong>Género:</strong> ${libro.genero}</p>
<p><strong>Estado:</strong> ${libro.estado}</p>
<div class="acciones">
<button class="btn-estado" onclick="cambiarEstado(${index})">Cambiar estado</button>
<button class="btn-eliminar" onclick="eliminarLibro(${index})">Eliminar</button>
</div>
`;

contenedorLibros.appendChild(tarjeta);
});
}

formLibro.addEventListener("submit", function(e) {
e.preventDefault();

const nuevoLibro = {
titulo: titulo.value,
autor: autor.value,
anio: anio.value,
genero: genero.value,
estado: estado.value
};

libros.push(nuevoLibro);
guardarLocalStorage();
mostrarLibros();
formLibro.reset();
});

function eliminarLibro(index) {
libros.splice(index, 1);
guardarLocalStorage();
mostrarLibros();
}

function cambiarEstado(index) {
if (libros[index].estado === "Leído") {
libros[index].estado = "Por leer";
} else {
libros[index].estado = "Leído";
}

guardarLocalStorage();
mostrarLibros();
}

buscar.addEventListener("input", mostrarLibros);
filtroGenero.addEventListener("change", mostrarLibros);

mostrarLibros();
