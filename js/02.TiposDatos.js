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
// TEMA 02: TIPOS DE DATOS EN JAVASCRIPT
// Tipos primitivos y typeof
// ============================================================================

const textoString = "Hola desde Cúa";
const numeroEntero = 16029567;
const numeroDecimal = 19.99;
const esActivo = true;
let valorNoAsignado;
const valorNulo = null;
const identificadorUnico = Symbol("id_unico");
const enteroGrande = 9007199254740993n;

console.log("string    :", textoString, "-> typeof:", typeof textoString);
console.log("number int:", numeroEntero, "-> typeof:", typeof numeroEntero);
console.log("number dec:", numeroDecimal, "-> typeof:", typeof numeroDecimal);
console.log("boolean   :", esActivo, "-> typeof:", typeof esActivo);
console.log("undefined :", valorNoAsignado, "-> typeof:", typeof valorNoAsignado);
console.log("null      :", valorNulo, "-> typeof:", typeof valorNulo, "(peculiaridad histórica de JS)");
console.log("symbol    :", identificadorUnico.description, "-> typeof:", typeof identificadorUnico);
console.log("bigint    :", enteroGrande, "-> typeof:", typeof enteroGrande);

alert(
    "TEMA 02: TIPOS DE DATOS\n" +
    "String    : " + textoString + " (" + typeof textoString + ")\n" +
    "Number    : " + numeroDecimal + " (" + typeof numeroDecimal + ")\n" +
    "Boolean   : " + esActivo + " (" + typeof esActivo + ")\n" +
    "Undefined : " + valorNoAsignado + " (" + typeof valorNoAsignado + ")\n" +
    "Null      : " + valorNulo + " (" + typeof valorNulo + ")\n" +
    "Symbol    : " + identificadorUnico.toString() + " (" + typeof identificadorUnico + ")\n" +
    "BigInt    : " + enteroGrande + "n (" + typeof enteroGrande + ")"
);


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