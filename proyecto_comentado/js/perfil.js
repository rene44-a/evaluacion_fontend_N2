"use strict";

/* Funciones usadas en este JS:
    localStorage.getItem: obtiene un dato guardado en el navegador usando su clave
    JSON.parse: convierte un texto en formato JSON de vuelta a un objeto o array de JavaScript
    getElementById: busca un elemento del HTML por su id y permite modificar su contenido
    .textContent: propiedad que asigna o lee el texto visible dentro de un elemento HTML
    split: divide un texto en un array usando el carácter indicado como separador (en este caso el espacio)
    map: recorre un array y transforma cada elemento, devuelve un nuevo array con los resultados
    join: une todos los elementos de un array en un solo texto usando el separador indicado
    toUpperCase: convierte un texto a mayúsculas
    forEach: recorre cada elemento de un array y ejecuta una función para cada uno
*/

/* Carga el perfil y las clases inscritas mediante LocalStorage
   si es que no hay clases guardadas crea un array vacio */
const perfil = JSON.parse(localStorage.getItem("perfilUsuario"));
const clases = JSON.parse(localStorage.getItem("clasesInscritas")) || [];


/* muestra los datos del perfil en la pagina
   Cada getElementById busca el contenedor que corresponde y le asigna un valor */
if (perfil) {
    document.getElementById("perfilNombre").textContent = perfil.nombre;
    document.getElementById("perfilEdad").textContent = perfil.edad;
    document.getElementById("perfilCorreo").textContent = perfil.correo;
    document.getElementById("perfilTelefono").textContent = perfil.telefono;
    document.getElementById("perfilRegion").textContent = perfil.region;
    document.getElementById("perfilComuna").textContent = perfil.comuna;
    document.getElementById("perfilNombreCon").textContent = perfil.nombreContacto;
    document.getElementById("perfilTelefonoCon").textContent = perfil.telefonoContacto;
    document.getElementById("perfilNivel").textContent = perfil.nivel;
    document.getElementById("perfilIniciales").textContent = perfil.nombre
        .split(" ")
        .map(palabra => palabra[0])
        .join("")
        .toUpperCase();
}
/* muestra el listado de clases inscritas
   Si no hay clases ensena un mensaje, pero si los hay los recorre y los agrega como items en una lista */
const listaClases = document.getElementById("listaClases");
listaClases.innerHTML = "";

if (clases.length === 0) {
    listaClases.innerHTML = `<li class="list-group-item">No tienes clases inscritas todavía.</li>`;
} else {
    clases.forEach(clase => {
        listaClases.innerHTML += `
            <li class="list-group-item d-flex justify-content-between">
                <span>${clase.Nombre}</span>
                <strong>${clase.Nivel} - ${clase.Horario}</strong>
            </li>
        `;
    });
}
