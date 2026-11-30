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
// TEMA 62: TRY_CATCH.JS
// Práctica de manejo de errores
// ============================================================================

class ErrorValidacion extends Error {
    constructor(mensaje, campo) {
        super(mensaje);
        this.name = "ErrorValidacion";
        this.campo = campo;
    }
}
function validarEdad(edad) {
    if (Number.isNaN(Number(edad))) throw new ErrorValidacion("La edad debe ser numérica", "edad");
    if (edad < 0 || edad > 120) throw new ErrorValidacion("Edad fuera de rango", "edad");
    return Number(edad);
}
const entrada = prompt("Ingresa tu edad:", "25");
try {
    const e = validarEdad(entrada);
    alert("Edad válida: " + e);
} catch (err) {
    if (err instanceof ErrorValidacion) alert(`Error en ${err.campo}: ${err.message}`);
    else throw err;                       // errores inesperados se relanzan
} finally {
    console.log("Validación finalizada");
}

// Errores asíncronos
async function cargar() {
    try { await fetch("https://dominio-que-no-existe.invalid"); }
    catch (e) { console.log("Fallo de red:", e.name); }
}
cargar();
// Error.cause (ES2022)
try { try { null.x; } catch (e) { throw new Error("Falló el proceso", { cause: e }); } }
catch (e) { console.log(e.message, "| causa:", e.cause.name); }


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
