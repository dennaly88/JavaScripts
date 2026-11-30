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
// TEMA 44: VALORES Y ATRIBUTOS DE LOS OBJETOS
// keys, values, entries, assign, desestructuración
// ============================================================================

const auto = { marca: "Toyota", modelo: "Corolla", anio: 2020 };

console.log("keys    :", Object.keys(auto));
console.log("values  :", Object.values(auto));
console.log("entries :", Object.entries(auto));
for (const [clave, valor] of Object.entries(auto)) console.log(clave, "=>", valor);

console.log("'marca' in auto  :", "marca" in auto);
console.log("hasOwn           :", Object.hasOwn(auto, "color"));
const { marca, ...resto } = auto;           
console.log(marca, resto);
console.log("assign :", Object.assign({}, auto, { color: "rojo" }));
console.log("spread :", { ...auto, anio: 2024 });
console.log("fromEntries:", Object.fromEntries([["a", 1], ["b", 2]]));


const anidado = { a: { b: 1 } };
const copia = JSON.parse(JSON.stringify(anidado));
copia.a.b = 99;
console.log(anidado.a.b);
alert(JSON.stringify(auto));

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
