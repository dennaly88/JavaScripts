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
// TEMA 51: FETCH
// Consumir APIs HTTP
// ============================================================================

const URL_API = "https://jsonplaceholder.typicode.com/users";
const lista = document.getElementById("lista");

async function cargarUsuarios() {
    try {
        const respuesta = await fetch(URL_API);
        if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
        const usuarios = await respuesta.json();
        usuarios.slice(0, 5).forEach(u => {
            const li = document.createElement("li");
            li.textContent = `${u.name} - ${u.email}`;
            lista.appendChild(li);
        });
    } catch (error) {
        lista.textContent = "No se pudo cargar: " + error.message;
    }
}

async function crearPost() {
    const r = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Hola", body: "Mundo", userId: 1 })
    });
    console.log("POST:", await r.json());
}
document.getElementById("btnCargar").onclick = cargarUsuarios;
document.getElementById("btnPost").onclick = crearPost;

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
