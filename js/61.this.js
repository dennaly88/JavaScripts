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
// TEMA 61: THIS.JS
// El valor de this
// ============================================================================

// 1. Global (en navegador, script clásico)
console.log("global:", this === window);

// 2. Método de objeto
const persona = {
    nombre: "Ana",
    saludar() { return "Hola, soy " + this.nombre; },
    saludarFlecha: () => "flecha -> this.nombre = " + this.nombre,   // this = window, no la persona
    retrasado() { setTimeout(() => console.log("flecha en timeout:", this.nombre), 100); }
};
console.log(persona.saludar());
console.log(persona.saludarFlecha());
persona.retrasado();

// 3. Función suelta pierde el this
const suelta = persona.saludar;
try { console.log(suelta()); } catch (e) { console.log("Error:", e.message); }

// 4. call, apply, bind
console.log(persona.saludar.call({ nombre: "Luis" }));
console.log(persona.saludar.apply({ nombre: "Eva" }));
const ligada = persona.saludar.bind({ nombre: "Marta" });
console.log(ligada());

// 5. Constructores y clases
function Auto(marca) { this.marca = marca; }
console.log(new Auto("Ford"));
class Perro { constructor(n) { this.nombre = n; } ladrar() { return this.nombre + " dice guau"; } }
console.log(new Perro("Rex").ladrar());

// 6. En eventos del DOM, this es el elemento (en funciones tradicionales)
document.getElementById("btn").addEventListener("click", function () { this.textContent = "¡Clic!"; });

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
