/*-----------------------------------------------------------------------------------------------------------|
| NOMBRE    :  DANNY JOSE JIMENEZ GUTIERREZ                                                                  |
| CURSO     :  JAVASCRIPT - PROYECTO FINAL: SISTEMA DE ATENCIÓN AL CLIENTE PARA UN RESTAURANTE               |
| MIRANDA , CUA  2026                                                                                        |
-----------------------------------------------------------------------------------------------------------*/

// productos.js: catálogo, carga/guardado JSON y consultas.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const RUTA = join(dirname(fileURLToPath(import.meta.url)), "data", "productos.json");
let catalogo = [];

export function cargarProductos() {
    try {
        if (!existsSync(RUTA)) throw new Error("No existe data/productos.json");
        catalogo = JSON.parse(readFileSync(RUTA, "utf8"));
        return catalogo;
    } catch (error) {
        console.error("Error al cargar productos:", error.message);
        catalogo = [];
        return catalogo;
    }
}

export function guardarProductos() {
    try {
        writeFileSync(RUTA, JSON.stringify(catalogo, null, 2), "utf8");
    } catch (error) {
        console.error("Error al guardar productos:", error.message);
    }
}

export const listarProductos = () => [...catalogo];
export const buscarPorCodigo = codigo => catalogo.find(p => p.codigo === String(codigo).trim().toUpperCase());
export const listarPorCategoria = cat => catalogo.filter(p => p.categoria.toLowerCase() === String(cat).trim().toLowerCase());
export const listarDisponibles = () => catalogo.filter(p => p.stock > 0);
export const categorias = () => [...new Set(catalogo.map(p => p.categoria))];

export function mostrarProductos(lista = catalogo) {
    if (lista.length === 0) return console.log("No hay productos para mostrar.");
    console.log("\nCÓD   PRODUCTO              CATEGORÍA   PRECIO   STOCK");
    console.log("-----------------------------------------------------");
    for (const p of lista) {
        console.log(
            p.codigo.padEnd(6) + p.nombre.padEnd(21) + p.categoria.padEnd(12) +
            ("$" + p.precio.toFixed(2)).padEnd(9) + (p.stock > 0 ? p.stock : "AGOTADO")
        );
    }
}

export function descontarStock(codigo, cantidad) {
    const p = buscarPorCodigo(codigo);
    if (p) p.stock -= cantidad;
}
export function devolverStock(codigo, cantidad) {
    const p = buscarPorCodigo(codigo);
    if (p) p.stock += cantidad;
}
