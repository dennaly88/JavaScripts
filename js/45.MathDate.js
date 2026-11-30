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
// TEMA 45: MATH Y DATE
// Matemáticas y fechas
// ============================================================================

console.log("PI     :", Math.PI);
console.log("round  :", Math.round(4.5), "| floor:", Math.floor(4.9), "| ceil:", Math.ceil(4.1), "| trunc:", Math.trunc(-4.9));
console.log("max/min:", Math.max(3, 9, 1), Math.min(3, 9, 1));
console.log("pow    :", Math.pow(2, 8), "| sqrt:", Math.sqrt(144), "| abs:", Math.abs(-7));
console.log("random :", Math.random());
console.log("Aleatorio 1-10:", Math.floor(Math.random() * 10) + 1);

const ahora = new Date();
console.log("Fecha :", ahora);
console.log("Año   :", ahora.getFullYear(), "| Mes:", ahora.getMonth() + 1, "| Día:", ahora.getDate());
console.log("Hora  :", ahora.getHours() + ":" + ahora.getMinutes());
console.log("Día semana (0=Dom):", ahora.getDay());
console.log("ISO   :", ahora.toISOString());
console.log("Local :", ahora.toLocaleDateString("es-VE"), ahora.toLocaleTimeString("es-VE"));
const navidad = new Date(2026, 11, 25);
console.log("Días para Navidad:", Math.ceil((navidad - ahora) / 86400000));
console.log("Timestamp:", Date.now());
alert("Hoy es " + ahora.toLocaleDateString("es-VE"));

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
