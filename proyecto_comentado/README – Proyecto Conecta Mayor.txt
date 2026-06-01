# README – Proyecto Conecta Mayor

## Descripción del Proyecto

Conecta Mayor es una aplicación web desarrollada con HTML y JavaScript orientada a personas mayores que desean mejorar sus habilidades tecnológicas.

La plataforma permite registrar usuarios mediante un formulario, evaluar su nivel de conocimientos digitales mediante un cuestionario, mostrar la información de su perfil y permitir la inscripción a distintas clases tecnológicas a través de un sistema de selección y carrito de clases.

El objetivo del proyecto es promover la inclusión digital de los adultos mayores mediante una interfaz simple y amigable.

---

## Funcionalidades Implementadas

* Registro de usuarios.
* Validación de formularios mediante JavaScript.
* Limpieza básica de entradas para prevenir código malicioso.
* Clasificación automática del usuario según su nivel tecnológico.
* Visualización de perfil de usuario.
* Selección de clases disponibles.
* Agregar y eliminar clases desde un carrito.
* Actualización dinámica del DOM.
* Uso de arreglos y objetos para almacenar información.

---

## Uso de Inteligencia Artificial

Durante el desarrollo del proyecto se utilizó Claude (Anthropic) como herramienta de apoyo para mejorar la calidad del código, aplicar buenas prácticas de programación y comprender conceptos relacionados con JavaScript y diseño web.

### Prompt 1: Validación de Formularios

"¿Cómo puedo validar un formulario de registro en JavaScript considerando campos obligatorios, correo electrónico válido, contraseña segura y medidas básicas para prevenir XSS?"

#### Sugerencia obtenida

Utilizar expresiones regulares para validar correos y contraseñas, además de limpiar los datos ingresados por el usuario eliminando caracteres potencialmente peligrosos.

#### Aplicación en el proyecto

Se implementó una función para limpiar texto ingresado por el usuario y se agregaron validaciones para correo electrónico, teléfono y contraseña antes de permitir el registro.

---

### Prompt 2: Uso de Arreglos y Objetos

"¿Cuál es la mejor forma de almacenar usuarios y clases seleccionadas en JavaScript utilizando arreglos y objetos?"

#### Sugerencia obtenida

Representar cada entidad mediante objetos y almacenar múltiples registros dentro de arreglos para facilitar la búsqueda y manipulación de datos.

#### Aplicación en el proyecto

La información del usuario se almacena como objeto y las clases seleccionadas se gestionan mediante arreglos que permiten agregar y eliminar elementos dinámicamente.

---

### Prompt 3: Carrito de Clases

"¿Cómo puedo crear un carrito dinámico utilizando JavaScript para agregar y eliminar elementos del DOM?"

#### Sugerencia obtenida

Mantener un arreglo con los elementos seleccionados y actualizar la interfaz mediante funciones reutilizables cada vez que cambie el contenido del carrito.

#### Aplicación en el proyecto

Se creó un arreglo para almacenar las clases seleccionadas y funciones encargadas de renderizar nuevamente el carrito, actualizar el contador y eliminar elementos.

---

### Prompt 4: Implementación de la página Mi Perfil con localStorage

"¿Cómo se puede implementar la página Mi Perfil para que muestre los datos ingresados en el formulario de inscripción, utilizando el archivo form.js como intermediario?"

#### Sugerencia obtenida

Utilizar localStorage como mecanismo de persistencia de datos entre páginas, ya que el proyecto es completamente frontend sin servidor. Guardar los datos con JSON.stringify al momento del registro y recuperarlos con JSON.parse al cargar el perfil. Separar la lógica en un archivo form.js con dos funciones: una para guardar y otra para cargar.

#### Aplicación en el proyecto

Se implementó el archivo form.js con las funciones guardarDatosInscripcion() y cargarPerfil(), permitiendo que los datos del formulario queden disponibles en la página de perfil al navegar entre páginas.

---

### Prompt 5: Uso de event.preventDefault()

"¿Que es event.preventDefault() y cuál es su función dentro del formulario?"

#### Sugerencia obtenida

Colocar event.preventDefault() como primera línea dentro de la función del addEventListener("submit", ...) en form.js. Su función es detener el comportamiento predeterminado del navegador, que consiste en recargar la página al enviar un formulario, lo cual borraría los datos antes de que JavaScript pueda procesarlos.

#### Aplicación en el proyecto

Se agregó event.preventDefault() al inicio de la función del evento submit en form.js, permitiendo que el código de validación y guardado en localStorage se ejecute antes de redirigir al usuario a la página de perfil.

---

## Reflexión Final

El uso de Inteligencia Artificial permitió comprender mejores prácticas de programación, optimizar la estructura del código y resolver problemas relacionados con validaciones, manipulación del DOM, organización de datos mediante arreglos y objetos, y diseño de interfaces accesibles para adultos mayores.

Sin embargo, todas las soluciones sugeridas fueron analizadas, adaptadas y probadas antes de incorporarlas al proyecto, permitiendo comprender su funcionamiento y aplicarlas de acuerdo con los requerimientos de la evaluación.
