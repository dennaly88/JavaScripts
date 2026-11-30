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
// TEMA 64: CLOSURES.JS
// Práctica de closures
// ============================================================================


const Banco = (function () {
    let saldo = 0;
    const historial = [];
    return {
        depositar(m) { saldo += m; historial.push(["depósito", m]); return saldo; },
        retirar(m) {
            if (m > saldo) throw new Error("Fondos insuficientes");
            saldo -= m; historial.push(["retiro", m]); return saldo;
        },
        saldo: () => saldo,
        historial: () => [...historial]
    };
})();
Banco.depositar(100);
Banco.retirar(30);
console.log("Saldo:", Banco.saldo(), Banco.historial());
console.log("¿Se puede leer la variable privada?", Banco.saldoPrivado === undefined);

function memoizar(fn) {
    const cache = new Map();
    return n => cache.has(n) ? cache.get(n) : (cache.set(n, fn(n)), cache.get(n));
}
const lento = n => { console.log("calculando", n); return n * n; };
const rapido = memoizar(lento);
console.log(rapido(9), rapido(9));        


const unaVez = fn => { let hecho = false, r; return (...a) => hecho ? r : (hecho = true, r = fn(...a)); };
const iniciar = unaVez(() => "iniciado");
console.log(iniciar(), iniciar());


function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
const buscar = debounce(q => console.log("Buscando", q), 300);
buscar("a"); buscar("ab"); buscar("abc");   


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