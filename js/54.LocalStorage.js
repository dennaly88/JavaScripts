/*-----------------------------------------------------------------------------------------------------------|
|------------------------------------------------------------------------------------------------------------|
|------------------------------------------------------------------------------------------------------------|
| NOMBRE    :  DANNY JOSE JIMENEZ GUTIERREZ                                                                  |
| CEDULA    :  16.029.567                                                                                    |
| TELEFONO  :  0424-281-44-55                                                                                |
| CORREO    :  DENNALY88@GMAIL.COM                                                                           |
|------------------------------------------------------------------------------------------------------------|
|  CURSO    : JAVASCRIPT                                                                                     |
|  DESARROLLADOR WEB                                                                                         |
|  MIRANDA , CUA  2026                                                                                       |
-------------------------------------------------------------------------------------------------------------|
-----------------------------------------------------------------------------------------------------------*/

"use strict";

// ============================================================================
// TEMA 54: LOCALSTORAGE
// Guardar datos en el navegador
// ============================================================================

const entrada = document.getElementById("dato");
const salida = document.getElementById("salida");

function mostrar() {
    const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    salida.innerHTML = tareas.map(t => `<li>${t}</li>`).join("");
}
document.getElementById("btnGuardar").onclick = () => {
    const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    if (entrada.value.trim()) tareas.push(entrada.value.trim());
    localStorage.setItem("tareas", JSON.stringify(tareas));  
    entrada.value = "";
    mostrar();
};
document.getElementById("btnBorrar").onclick = () => { localStorage.removeItem("tareas"); mostrar(); };
mostrar();

localStorage.setItem("tema", "oscuro");
console.log(localStorage.getItem("tema"), "| claves:", localStorage.length);


/*-----------------------------------------------------------------------------------------------------------|
|------------------------------------------------------------------------------------------------------------|
|------------------------------------------------------------------------------------------------------------|
| NOMBRE    :  DANNY JOSE JIMENEZ GUTIERREZ                                                                  |
| CEDULA    :  16.029.567                                                                                    |
| TELEFONO  :  0424-281-44-55                                                                                |
| CORREO    :  DENNALY88@GMAIL.COM                                                                           |
|------------------------------------------------------------------------------------------------------------|
|  CURSO    : JAVASCRIPT                                                                                     |
|  DESARROLLADOR WEB                                                                                         |
|  MIRANDA , CUA  2026                                                                                       |
-------------------------------------------------------------------------------------------------------------|
-----------------------------------------------------------------------------------------------------------*/
