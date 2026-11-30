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
// TEMA 13: ADDEVENTLISTENER
// Registrar múltiples eventos
// ============================================================================

const boton = document.getElementById("btn");
const salida = document.getElementById("salida");

function porClic(evento) {
    salida.textContent = "Clic en: " + evento.target.id + " | x=" + evento.clientX;
}
boton.addEventListener("click", porClic);
boton.addEventListener("click", () => console.log("Segundo listener (se pueden agregar varios)"));
boton.addEventListener("mouseover", () => boton.style.background = "#bbf7d0");
boton.addEventListener("mouseout", () => boton.style.background = "");

boton.addEventListener("dblclick", () => alert("Doble clic (una vez)"), { once: true });

document.getElementById("btnQuitar").addEventListener("click", () => {
    boton.removeEventListener("click", porClic);
    salida.textContent = "Listener removido";
});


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
