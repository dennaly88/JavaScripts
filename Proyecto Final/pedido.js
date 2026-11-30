/*-----------------------------------------------------------------------------------------------------------|
| NOMBRE    :  DANNY JOSE JIMENEZ GUTIERREZ                                                                  |
| CURSO     :  JAVASCRIPT - PROYECTO FINAL: SISTEMA DE ATENCIÓN AL CLIENTE PARA UN RESTAURANTE               |
| MIRANDA , CUA  2026                                                                                        |
-----------------------------------------------------------------------------------------------------------*/

// pedido.js: gestión del pedido y sus estados.
import { buscarPorCodigo, descontarStock, devolverStock } from "./productos.js";

export const ESTADOS = Object.freeze({
    ABIERTO: "abierto", FINALIZADO: "finalizado", PAGADO: "pagado", CANCELADO: "cancelado"
});

let contadorPedidos = 0;

export function crearPedido(cliente = "Cliente") {
    contadorPedidos++;
    return { id: contadorPedidos, cliente, items: [], estado: ESTADOS.ABIERTO, fecha: new Date().toISOString() };
}

function validarAbierto(pedido) {
    if (pedido.estado !== ESTADOS.ABIERTO) throw new Error(`El pedido está ${pedido.estado}; no se puede modificar.`);
}
function validarCantidad(cantidad) {
    if (!Number.isInteger(cantidad) || cantidad <= 0) throw new Error("La cantidad debe ser un entero mayor que 0.");
}

export function pedirProducto(pedido, codigo, cantidad) {
    validarAbierto(pedido);
    validarCantidad(cantidad);
    const producto = buscarPorCodigo(codigo);
    if (!producto) throw new Error(`El producto "${codigo}" no existe.`);
    if (producto.stock < cantidad) throw new Error(`Stock insuficiente de ${producto.nombre} (disponible: ${producto.stock}).`);

    const existente = pedido.items.find(i => i.codigo === producto.codigo);
    if (existente) existente.cantidad += cantidad;
    else pedido.items.push({ codigo: producto.codigo, nombre: producto.nombre, precio: producto.precio, cantidad });
    descontarStock(producto.codigo, cantidad);
    return pedido;
}

export function modificarCantidad(pedido, codigo, nuevaCantidad) {
    validarAbierto(pedido);
    if (nuevaCantidad === 0) return eliminarItem(pedido, codigo);
    validarCantidad(nuevaCantidad);
    const item = pedido.items.find(i => i.codigo === String(codigo).toUpperCase());
    if (!item) throw new Error("Ese producto no está en el pedido.");
    const producto = buscarPorCodigo(item.codigo);
    const diferencia = nuevaCantidad - item.cantidad;
    if (diferencia > producto.stock) throw new Error(`Stock insuficiente (disponible: ${producto.stock}).`);
    descontarStock(item.codigo, diferencia);       // si es negativa, devuelve stock
    item.cantidad = nuevaCantidad;
    return pedido;
}

export function eliminarItem(pedido, codigo) {
    validarAbierto(pedido);
    const i = pedido.items.findIndex(it => it.codigo === String(codigo).toUpperCase());
    if (i === -1) throw new Error("Ese producto no está en el pedido.");
    devolverStock(pedido.items[i].codigo, pedido.items[i].cantidad);
    pedido.items.splice(i, 1);
    return pedido;
}

export function verPedido(pedido) {
    console.log(`\n=== PEDIDO #${pedido.id} | ${pedido.cliente} | estado: ${pedido.estado} ===`);
    if (pedido.items.length === 0) return console.log("(pedido vacío)");
    pedido.items.forEach(i =>
        console.log(`${i.codigo}  ${i.nombre.padEnd(20)} x${String(i.cantidad).padEnd(3)} $${(i.precio * i.cantidad).toFixed(2)}`));
}

export function finalizarPedido(pedido) {
    validarAbierto(pedido);
    if (pedido.items.length === 0) throw new Error("No se puede finalizar un pedido vacío.");
    pedido.estado = ESTADOS.FINALIZADO;
    return pedido;
}

export function cancelarPedido(pedido) {
    if (pedido.estado === ESTADOS.PAGADO) throw new Error("No se puede cancelar un pedido ya pagado.");
    if (pedido.estado === ESTADOS.CANCELADO) throw new Error("El pedido ya estaba cancelado.");
    pedido.items.forEach(i => devolverStock(i.codigo, i.cantidad));
    pedido.estado = ESTADOS.CANCELADO;
    return pedido;
}
