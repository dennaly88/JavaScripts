/*-----------------------------------------------------------------------------------------------------------|
| NOMBRE    :  DANNY JOSE JIMENEZ GUTIERREZ                                                                  |
| CURSO     :  JAVASCRIPT - PROYECTO FINAL: SISTEMA DE ATENCIÓN AL CLIENTE PARA UN RESTAURANTE               |
| MIRANDA , CUA  2026                                                                                        |
-----------------------------------------------------------------------------------------------------------*/

// app.js: punto de entrada. Ejecuta con:  node app.js
import readline from "node:readline";
import { stdin as input, stdout as output } from "node:process";
import { cargarProductos, guardarProductos, mostrarProductos, listarDisponibles, listarPorCategoria, buscarPorCodigo, categorias } from "./productos.js";
import { crearPedido, pedirProducto, modificarCantidad, eliminarItem, verPedido, finalizarPedido, cancelarPedido } from "./pedido.js";
import { calcularCosto, cobrarPedido, emitirTicket } from "./caja.js";

const rl = readline.createInterface({ input, output });
// Cola de líneas: funciona tanto en modo interactivo como con entrada redirigida.
const lineas = [], esperando = [];
let cerrado = false;
rl.on("line", l => (esperando.length ? esperando.shift()(l) : lineas.push(l)));
rl.on("close", () => { cerrado = true; esperando.forEach(r => r("0")); });
const preguntar = txt => new Promise(resolve => {
    output.write(txt);
    if (lineas.length) return resolve(lineas.shift().trim());
    if (cerrado) return resolve("0");
    esperando.push(l => resolve(l.trim()));
});

function menu() {
    console.log(`
===== SISTEMA DE ATENCIÓN AL CLIENTE =====
1. Ver todos los productos      6. Calcular costo
2. Ver por categoría            7. Finalizar pedido
3. Ver disponibles              8. Cobrar pedido
4. Pedir producto               9. Cancelar pedido
5. Ver pedido                   10. Modificar/eliminar ítem
11. Nuevo pedido                0. Salir`);
}

async function leerNumero(texto) {
    const n = Number(await preguntar(texto));
    if (Number.isNaN(n)) throw new Error("Debes ingresar un número válido.");
    return n;
}

async function main() {
    cargarProductos();
    let pedido = crearPedido(await preguntar("Nombre del cliente: ") || "Cliente");
    let continuar = true;

    while (continuar) {
        menu();
        const opcion = await preguntar("Elige una opción: ");
        try {
            switch (opcion) {
                case "1": mostrarProductos(); break;
                case "2": {
                    console.log("Categorías:", categorias().join(", "));
                    mostrarProductos(listarPorCategoria(await preguntar("Categoría: ")));
                    break;
                }
                case "3": mostrarProductos(listarDisponibles()); break;
                case "4": {
                    const codigo = await preguntar("Código del producto: ");
                    const cant = await leerNumero("Cantidad: ");
                    pedirProducto(pedido, codigo, cant);
                    console.log("✔ Producto agregado.");
                    break;
                }
                case "5": verPedido(pedido); break;
                case "6": {
                    if (pedido.items.length === 0) throw new Error("El pedido está vacío.");
                    const d = Number(await preguntar("Descuento % (0): ")) || 0;
                    const p = Number(await preguntar("Propina % (0): ")) || 0;
                    console.log(calcularCosto(pedido, { descuento: d, propina: p }));
                    break;
                }
                case "7": finalizarPedido(pedido); console.log("✔ Pedido finalizado."); break;
                case "8": {
                    const d = Number(await preguntar("Descuento % (0): ")) || 0;
                    const p = Number(await preguntar("Propina % (0): ")) || 0;
                    const total = calcularCosto(pedido, { descuento: d, propina: p }).total;
                    console.log(`Total a pagar: $${total.toFixed(2)}`);
                    const recibido = await leerNumero("Monto recibido: ");
                    cobrarPedido(pedido, recibido, { descuento: d, propina: p });
                    emitirTicket(pedido);
                    guardarProductos();           // persiste el stock actualizado
                    break;
                }
                case "9": cancelarPedido(pedido); console.log("✔ Pedido cancelado."); guardarProductos(); break;
                case "10": {
                    verPedido(pedido);
                    const codigo = await preguntar("Código a modificar: ");
                    const cant = await leerNumero("Nueva cantidad (0 = eliminar): ");
                    cant === 0 ? eliminarItem(pedido, codigo) : modificarCantidad(pedido, codigo, cant);
                    console.log("✔ Pedido actualizado.");
                    break;
                }
                case "11": pedido = crearPedido(await preguntar("Nombre del cliente: ") || "Cliente"); console.log("✔ Nuevo pedido creado."); break;
                case "0": continuar = false; break;
                default: console.log("Opción inválida.");
            }
        } catch (error) {
            console.log("⚠ " + error.message);
        }
    }
    guardarProductos();
    rl.close();
    console.log("Hasta pronto.");
}
main();
