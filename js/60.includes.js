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
// TEMA 60: INCLUDES.JS
// Práctica de includes
// ============================================================================

const permitidos = ["admin", "editor", "lector"];
const rol = prompt("Ingresa tu rol:", "editor");
console.log(permitidos.includes(rol) ? "Acceso permitido" : "Acceso denegado");

// En strings, distingue mayúsculas
const frase = "Aprendiendo JavaScript";
console.log(frase.includes("java"), frase.toLowerCase().includes("java"));
console.log(frase.includes("Java", 11));           // desde la posición 11

// Búsqueda de palabras prohibidas
const prohibidas = ["spam", "estafa"];
const mensaje = "Esto es una estafa total";
console.log("¿Contiene prohibidas?", prohibidas.some(p => mensaje.toLowerCase().includes(p)));

// Evitar duplicados
const carrito = ["pan"];
["pan", "leche"].forEach(i => { if (!carrito.includes(i)) carrito.push(i); });
console.log(carrito);
alert(permitidos.includes(rol) ? "Acceso permitido" : "Acceso denegado");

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
