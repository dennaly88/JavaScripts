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
// TEMA 68: PROTOTYPE.JS
// Herencia prototipal
// ============================================================================

function Persona(nombre) { this.nombre = nombre; }
Persona.prototype.saludar = function () { return "Hola, soy " + this.nombre; };

const p = new Persona("Ana");
console.log(p.saludar());
console.log("Propiedad propia:", Object.hasOwn(p, "nombre"), "| saludar propia:", Object.hasOwn(p, "saludar"));
console.log(Object.getPrototypeOf(p) === Persona.prototype);
console.log(p.__proto__ === Persona.prototype);


function Estudiante(nombre, carrera) { Persona.call(this, nombre); this.carrera = carrera; }
Estudiante.prototype = Object.create(Persona.prototype);
Estudiante.prototype.constructor = Estudiante;
Estudiante.prototype.estudiar = function () { return this.nombre + " estudia " + this.carrera; };
const e = new Estudiante("Luis", "Ingeniería");
console.log(e.saludar(), "|", e.estudiar(), "|", e instanceof Persona);


const animal = { sonido() { return "..."; } };
const gato = Object.create(animal);
gato.sonido = () => "miau";
console.log(gato.sonido(), Object.getPrototypeOf(gato) === animal);


class Vehiculo { constructor(m) { this.marca = m; } mover() { return this.marca + " se mueve"; } }
class Moto extends Vehiculo { mover() { return super.mover() + " en dos ruedas"; } }
console.log(new Moto("Yamaha").mover());
console.log(typeof Vehiculo, Moto.prototype instanceof Vehiculo);


Array.prototype.ultimo = function () { return this[this.length - 1]; };
console.log([1, 2, 3].ultimo());

alert("Revisa la cadena de prototipos en la consola.");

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
