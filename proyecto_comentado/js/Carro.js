"use strict"

/* Funciones usadas en este JS:
    querySelectorAll: busca todos los elementos del html que coincidad con el selector y los devuelve
    querySelector: busca solo el primer elemento que coincida con el selector
    addEventListener: sirve para aplicarle una accion cuando suceda un evento como darle a un boton submit o hacer click
    closest: revisa si el elemento que clikeaste coincide con el selector
    querySelector : busca el elemento que pediste dentro de la tarjeta y extrae su texto
    find: recorre el array buscando el elemento que cumpla con la condicion pedida y entrega el primero que encuentra
    push: agrega el elemento al final de la lista
    createElement: crea un elemento html nuevo y no lo muestra temporalmente en pantalla
    appendChild: crea un elemento dentro de otro elemento que tu indiques
    querySelectorAll (botonesEliminar): obtiene todos los botones de eliminar que se hayan generado
    getAttribute: lee el valor de un atributo especifico que pedimos (en este caso el indice)
    parseInt: convierte un texto a número
    splice: elimina elementos de la posicion que tu eligas y en la cantidad que eligas tambien
    JSON.stringify(sugerencia ia): ocnvierte un objeto de JavaScript a texto JSON para guardarlo (en este caso para guardar el carrito en localStorage[guardar informacion entre paginas])
    localStorage.setItem: guarda un dato entre paginas con una clave para identificarlo
    window.location.href: redirige a otra página
*/


let contenedorCarrito = [];

const tarjetasClases = document.querySelectorAll(".tarjeta");

const listadoCarrito = document.querySelector(".listado_carrito");

const contadorCarrito = document.querySelector(".contador_carrito");

const botonVaciar = document.querySelector("#vaciarCarrito");


/* Detecta clicks en las tarjetas
   Recorre las tarjetas y si el click fue en agregar,
   toma la informacion de esa tarjeta y la añade al carro si no existe
*/
tarjetasClases.forEach(tarjeta => {

    tarjeta.addEventListener("click", e => {

        if (e.target.closest(".boton")) {

            const infoClase = {
                Nombre: tarjeta.querySelector(".nombre").textContent,
                Nivel: tarjeta.querySelector(".nivel").textContent,
                Horario: tarjeta.querySelector(".horario").textContent
            };

            const claseExistente = contenedorCarrito.find(
                clase => clase.Nombre === infoClase.Nombre
            );

            if (!claseExistente) {
                contenedorCarrito.push(infoClase);
            }

            actualizarCarrito();
        }
    });
});


/* Muestra el carro en pantalla
   limpia el contenido y construye la tabla con las clases agregando un boton de eliminar con el indice de las clases
*/
function actualizarCarrito() {

    listadoCarrito.innerHTML = "";

    contenedorCarrito.forEach((clase, index) => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${clase.Nombre}</td>

            <td>${clase.Nivel}</td>

            <td>${clase.Horario}</td>

            <td>
                <button class="btn btn-danger btn-sm quitar" data-index="${index}">
                    Eliminar
                </button>
            </td>
        `;

        listadoCarrito.appendChild(fila);
    });

    actualizarContador();
    eliminarClaseCarrito();
}


/* Actualiza el numero que muestra cuantas clases hay en el carro 
*/
function actualizarContador() {
    contadorCarrito.textContent = contenedorCarrito.length;
}


/* Elimina una clase específica del carro
   busca entre los botonees de "quitar", lee su id y borra ese elemento de la lista,
   luego redibuja el carrito actualizado 
*/
function eliminarClaseCarrito() {

    const botonesEliminar = document.querySelectorAll(".quitar");

    botonesEliminar.forEach(boton => {

        boton.addEventListener("click", e => {

            const index = parseInt(e.target.getAttribute("data-index"));

            contenedorCarrito.splice(index, 1);

            actualizarCarrito();
        });
    });
}


/*vacia el carro al rresionar el boton asignado 
*/
if (botonVaciar) {
    botonVaciar.addEventListener("click", () => {

        contenedorCarrito = [];

        actualizarCarrito();
    });
}


/* finaliza inscripcion
   Verifica que haya una clase, guarda en localStorage
   y va al perfil usuario 
   */
const botonFinalizar = document.querySelector("#finalizarInscripcion");

if (botonFinalizar) {
    botonFinalizar.addEventListener("click", () => {

        if (contenedorCarrito.length === 0) {
            alert("Debes agregar al menos una clase antes de finalizar la inscripción.");
            return;
        }

        localStorage.setItem("clasesInscritas", JSON.stringify(contenedorCarrito));
        window.location.href = "mi_perfil.html";
    });
}
