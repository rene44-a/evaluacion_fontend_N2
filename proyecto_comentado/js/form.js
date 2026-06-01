"use strict"

/* Funciones usadas en este JS:
    event.preventDefault: evita que el formulario recargue la página al enviarse
    trim: elimina los espacios en blanco al inicio y al final de un texto
    replaceAll: reemplaza todas las apariciones de un carácter dentro de un texto
    RegExp (/ /): define un patrón de texto para validar que un valor cumpla ciertas reglas
    .test: comprueba si un texto cumple con el patrón de la expresión regular, devuelve true o false
    filter: recorre un array y devuelve uno nuevo solo con los elementos que cumplan la condición
    .length: propiedad que indica cuántos elementos tiene un array o cuántos caracteres tiene un texto
*/

const formulario = document.getElementById("formRegistro");

const mensaje = document.getElementById("mensaje");


/* limpia el texto de caracteres y iconos
   ademas evita que el usuario ingrese scripts maliciosos */
function limpiarTexto(texto){
    return texto
    .trim()
    .replaceAll("<","")
    .replaceAll(">","")
    .replaceAll('"',"")
    .replaceAll("'","");
}


/* recibe el envio de formulario y procesa los campos ingresados
   valida las contrasenas, el formato, el telefono y luego en base a las respuestas calcula el nivel
   del usuario segun sus respuestas y guarda en localStorage */
formulario.addEventListener("submit", function(event){
    event.preventDefault();

    let nombre = limpiarTexto(document.getElementById("nombre").value);
    let edad = document.getElementById("edad").value;
    let correo = limpiarTexto(document.getElementById("correo").value);
    let telefono = document.getElementById("telefono").value;
    let region = document.getElementById("region").value;
    let comuna = document.getElementById("comuna").value;
    let nombreCon = limpiarTexto(document.getElementById("nombreCon").value);
    let telefonoCon = document.getElementById("telefonoCon").value;
    let clave = document.getElementById("clave").value;
    let confirmar = document.getElementById("confirmar").value;

    // exige minimo 8 caracteres, una mayuscula y numero
    let patronClave = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;
    if (clave !== confirmar) {
        mensaje.textContent = "Las contraseñas no coinciden.";
        return;
    }

    if (!patronClave.test(clave)) {
        mensaje.textContent = "La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número.";
        return;
    }

    if (!/^[0-9]{9}$/.test(telefono)) {
        mensaje.textContent = "El teléfono debe tener 9 números.";
        return;
    }

    /* calcula el nivel del usuario
       crea un contador de respuestas para calcular si fueron mas si, un poco o no para asignar el nivel */
    let respuestas = [
        document.getElementById("SabeWsp").value,
        document.getElementById("SabeVideollamadas").value,
        document.getElementById("UsaClaveUnica").value,
        document.getElementById("PagadoCuentas").value,
        document.getElementById("ReconoceFraude").value,
        document.getElementById("ConfianzaNavegar").value
    ];

    let cantidadSi = respuestas.filter(respuesta => respuesta === "si").length;
    let cantidadUnPoco = respuestas.filter(respuesta => respuesta === "un poco").length;
    let cantidadNo = respuestas.filter(respuesta => respuesta === "no").length;

    let nivel = "";

    if (cantidadSi > cantidadUnPoco && cantidadSi > cantidadNo) {
        nivel = "Avanzado";
    } else if (cantidadNo > cantidadSi && cantidadNo > cantidadUnPoco) {
        nivel = "Básico";
    } else {
        nivel = "Medio";
    }

    /* construye el perfil con los datos ingreados anteriormente
       lo guarda en localstorage y luego te redirije a la pagina clases */
    let perfil = {
        nombre: nombre,
        edad: edad,
        correo: correo,
        telefono: telefono,
        region: region,
        comuna: comuna,
        nombreContacto: nombreCon,
        telefonoContacto: telefonoCon,
        nivel: nivel,
        nivelWhatsapp: document.getElementById("SabeWsp").value,
        videollamadas: document.getElementById("SabeVideollamadas").value,
        claveUnica: document.getElementById("UsaClaveUnica").value,
        pagoCuentas: document.getElementById("PagadoCuentas").value,
        fraude: document.getElementById("ReconoceFraude").value,
        confianza: document.getElementById("ConfianzaNavegar").value
    };

    localStorage.setItem("perfilUsuario", JSON.stringify(perfil));

    mensaje.textContent = "Registro guardado correctamente.";

    window.location.href = "Clases.html";
});
