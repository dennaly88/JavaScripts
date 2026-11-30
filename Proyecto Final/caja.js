/*-----------------------------------------------------------------------------------------------------------|
| NOMBRE    :  DANNY JOSE JIMENEZ GUTIERREZ                                                                  |
| CURSO     :  JAVASCRIPT - PROYECTO FINAL: SISTEMA DE ATENCIÓN AL CLIENTE PARA UN RESTAURANTE               |
| MIRANDA , CUA  2026                                                                                        |
-----------------------------------------------------------------------------------------------------------*/

// caja.js: cálculo de costos, cobro y ticket.
import { ESTADOS } from "./pedido.js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export const IVA = 0.16;
const RUTA_VENTAS = join(dirname(fileURLToPath(import.meta.url)), "data", "ventas.json");

export function calcularCosto(pedido, { descuento = 0, propina = 0 } = {}) {
    if (descuento < 0 || descuento > 100) throw new Error("El descuento debe estar entre 0 y 100.");
    if (propina < 0 || propina > 100) throw new Error("La propina debe estar entre 0 y 100.");
    const subtotal = pedido.items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
    const montoDescuento = subtotal * descuento / 100;
    const base = subtotal - montoDescuento;
    const impuesto = base * IVA;
    const montoPropina = base * propina / 100;
    const total = base + impuesto + montoPropina;
    const r = n => Math.round(n * 100) / 100;
    return { subtotal: r(subtotal), descuento: r(montoDescuento), impuesto: r(impuesto), propina: r(montoPropina), total: r(total) };
}

export function cobrarPedido(pedido, montoRecibido, opciones = {}) {
    if (pedido.estado === ESTADOS.PAGADO) throw new Error("Este pedido ya fue cobrado.");
    if (pedido.estado === ESTADOS.CANCELADO) throw new Error("No se puede cobrar un pedido cancelado.");
    if (pedido.estado !== ESTADOS.FINALIZADO) throw new Error("Primero debes finalizar el pedido.");
    if (typeof montoRecibido !== "number" || Number.isNaN(montoRecibido)) throw new Error("Monto inválido.");

    const costo = calcularCosto(pedido, opciones);
    if (montoRecibido < costo.total) throw new Error(`Monto insuficiente. Total: $${costo.total.toFixed(2)}.`);
    const cambio = Math.round((montoRecibido - costo.total) * 100) / 100;
    pedido.estado = ESTADOS.PAGADO;
    pedido.costo = costo;
    pedido.recibido = montoRecibido;
    pedido.cambio = cambio;
    registrarVenta(pedido);
    return { costo, cambio };
}

export function emitirTicket(pedido) {
    if (!pedido.costo) throw new Error("El pedido aún no tiene un cobro registrado.");
    const l = "=".repeat(40);
    console.log(`\n${l}\n      RESTAURANTE  -  TICKET #${pedido.id}\n${l}`);
    console.log(`Cliente: ${pedido.cliente}\nFecha  : ${new Date(pedido.fecha).toLocaleString("es-VE")}\n${"-".repeat(40)}`);
    pedido.items.forEach(i => console.log(`${i.nombre.padEnd(22)} ${String(i.cantidad).padStart(2)} x $${i.precio.toFixed(2).padStart(6)}`));
    const c = pedido.costo;
    console.log("-".repeat(40));
    console.log(`Subtotal : $${c.subtotal.toFixed(2)}`);
    if (c.descuento) console.log(`Descuento: -$${c.descuento.toFixed(2)}`);
    console.log(`IVA 16%  : $${c.impuesto.toFixed(2)}`);
    if (c.propina) console.log(`Propina  : $${c.propina.toFixed(2)}`);
    console.log(`TOTAL    : $${c.total.toFixed(2)}\nRecibido : $${pedido.recibido.toFixed(2)}\nCambio   : $${pedido.cambio.toFixed(2)}\n${l}\n   ¡Gracias por su visita!\n${l}`);
}

function registrarVenta(pedido) {
    try {
        const ventas = existsSync(RUTA_VENTAS) ? JSON.parse(readFileSync(RUTA_VENTAS, "utf8")) : [];
        ventas.push({ id: pedido.id, cliente: pedido.cliente, fecha: pedido.fecha, total: pedido.costo.total, items: pedido.items });
        writeFileSync(RUTA_VENTAS, JSON.stringify(ventas, null, 2), "utf8");
    } catch (error) {
        console.error("No se pudo registrar la venta:", error.message);
    }
}
