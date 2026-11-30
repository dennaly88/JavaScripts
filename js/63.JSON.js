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
// TEMA 63: JSON.JS
// Práctica de JSON
// ============================================================================

const inventario = [
    { codigo: "P01", nombre: "Pizza", precio: 12.5, stock: 10 },
    { codigo: "P02", nombre: "Pasta", precio: 9, stock: 0 }
];
const texto = JSON.stringify(inventario, null, 2);
console.log(texto);


const recuperado = JSON.parse(texto);
console.log(recuperado.filter(p => p.stock > 0));


function leerSeguro(t, porDefecto = null) {
    try { return JSON.parse(t); } catch { return porDefecto; }
}
console.log(leerSeguro("{malo}", []));


const pedido = { id: 1, creado: new Date(), toJSON() { return { id: this.id, fecha: this.creado.toISOString() }; } };
console.log(JSON.stringify(pedido));


const copia = JSON.parse(JSON.stringify(inventario));
copia[0].precio = 99;
console.log(inventario[0].precio);


localStorage.setItem("inventario", JSON.stringify(inventario));
console.log(JSON.parse(localStorage.getItem("inventario")));
alert("JSON guardado en localStorage");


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
