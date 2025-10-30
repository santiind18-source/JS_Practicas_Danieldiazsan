// main.js - Depuración, Estilo, Comentarios y APIs Web

// =============================================================================
// TEMA: 3.1 Depuración en el navegador (15/05/2024)
// Uso de console.log(), console.warn(), console.error() para mensajes de depuración.
// =============================================================================
console.log("3.1 Depuración: Iniciando script.");
const output3_1 = document.getElementById('output-3-1');

try {
    let dato1 = 25;
    let dato2 = 15;
    let resultado = dato1 - dato2;
    console.log("3.1 Depuración: La resta es:", resultado);
    output3_1.innerHTML += `<li>Resta: ${resultado}</li>`;

    let userProfile = { id: 101, status: "activo" };
    console.log("3.1 Depuración: Perfil de usuario:", userProfile);
    output3_1.innerHTML += `<li>Perfil: { id: 101, status: "activo" }</li>`;

    console.warn("3.1 Depuración: Revisar configuración de caché.");
    output3_1.innerHTML += `<li>Advertencia: Configuración de caché.</li>`;

    // throw new Error("Fallo en la conexión al servidor."); // Descomentar para ver error
} catch (error) {
    console.error("3.1 Depuración: Error capturado:", error.message);
    output3_1.innerHTML += `<li>Error: ${error.message}</li>`;
}
console.log("3.1 Depuración: Script finalizado.");
output3_1.innerHTML += `<p>Revisa la consola (F12) para ver todos los mensajes.</p>`;


// =============================================================================
// TEMA: 3.2 Estilo de codificación (15/05/2024)
// Demuestra un código legible con indentación, espacios y nombres descriptivos.
// =============================================================================
const output3_2 = document.getElementById('output-3-2');
const code3_2 = document.getElementById('code-3-2');

function calcularPrecioFinal(precioBase, impuestoTasa) { // camelCase
    const precioConImpuesto = precioBase * (1 + impuestoTasa);
    return precioConImpuesto;
}

const itemPrecio = 150;
const ivaTasa = 0.21;
const precioTotal = calcularPrecioFinal(itemPrecio, ivaTasa);

output3_2.innerHTML = `Precio final del artículo: $${precioTotal.toFixed(2)}`;

const styledCode = `function calcularPrecioFinal(precioBase, impuestoTasa) {
    const precioConImpuesto = precioBase * (1 + impuestoTasa);
    return precioConImpuesto;
}

const itemPrecio = 150;
const ivaTasa = 0.21;
const precioTotal = calcularPrecioFinal(itemPrecio, ivaTasa);`;

code3_2.textContent = styledCode;
console.log("3.2 Estilo: Código bien formateado demostrado.");


// =============================================================================
// TEMA: 3.3 Comentarios (15/05/2024)
// Uso de comentarios de línea (//) y bloque (/* ... */) para documentar el código.
// =============================================================================

// `currentTheme` almacena el tema activo de la UI.
let currentTheme = "dark";

/*
  `applyTheme` aplica el tema especificado a la interfaz.
  Parámetros:
  - themeName: string, el nombre del tema ('light' o 'dark').
*/
function applyTheme(themeName) {
    console.log(`3.3 Comentarios: Aplicando tema: ${themeName}`);
    // Lógica para cambiar CSS, etc.
}

applyTheme(currentTheme); // Llamada para aplicar el tema inicial.

let itemQuantity = 5; // Cantidad de productos en el carrito.

/* console.log("Código comentado, no se ejecuta."); */


// =============================================================================
// TEMA: 3.4 Fetch API: GET (15/05/2024)
// Realiza una solicitud GET a una API pública (JSONPlaceholder).
// =============================================================================
const output3_4 = document.getElementById('output-3-4');

fetch('https://jsonplaceholder.typicode.com/todos/1') // Obtiene un 'todo' de ejemplo
    .then(response => response.ok ? response.json() : Promise.reject(`Error HTTP: ${response.status}`))
    .then(data => {
        output3_4.innerHTML = `
            <h3>Tarea ID: ${data.id}</h3>
            <h4>Título: ${data.title}</h4>
            <p><strong>Completado:</strong> ${data.completed ? 'Sí' : 'No'}</p>
        `;
        console.log("3.4 Fetch: Tarea obtenida:", data);
    })
    .catch(error => {
        output3_4.innerHTML = `<p style="color: red;">Error al obtener tarea: ${error.message}</p>`;
        console.error("3.4 Fetch: Error:", error);
    });
console.log("3.4 Fetch: Solicitud GET iniciada para la tarea 1.");


// =============================================================================
// TEMA: 3.5 FormData (15/05/2024)
// Demuestra cómo crear y enviar datos tipo formulario con `FormData` y `Fetch`.
// =============================================================================
const output3_5 = document.getElementById('output-3-5');

function submitFormData() {
    const formData = new FormData();
    formData.append('productName', 'Monitor 27"');
    formData.append('price', 299.99);
    formData.append('description', 'Monitor LED de alta resolución.');

    // Simular archivo adjunto
    const blobFile = new File(["imagen binaria"], "monitor.jpg", { type: "image/jpeg" });
    formData.append('productImage', blobFile);

    console.log("3.5 FormData: Datos a enviar:");
    for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }

    fetch('https://jsonplaceholder.typicode.com/posts', { // Simula envío POST
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        output3_5.innerHTML = `<p><strong>Formulario enviado (simulado):</strong></p><pre>${JSON.stringify(data, null, 2)}</pre>`;
        console.log("3.5 FormData: Respuesta del servidor:", data);
    })
    .catch(error => {
        output3_5.innerHTML = `<p style="color: red;">Error al enviar formulario: ${error.message}</p>`;
        console.error("3.5 FormData: Error:", error);
    });
}


// =============================================================================
// TEMA: 3.6 Fetch: Progreso de la descarga (15/05/2024)
// Monitorea el progreso de descarga de un archivo grande usando `ReadableStream`.
// =============================================================================
const progress3_6 = document.getElementById('progress-3-6');
const progressbar3_6 = document.getElementById('progressbar-3-6');
const output3_6 = document.getElementById('output-3-6');

async function trackDownloadProgress() {
    output3_6.innerHTML = '<p>Iniciando descarga de datos grandes...</p>';
    progress3_6.textContent = '0%';
    progressbar3_6.value = 0;

    try {
        const response = await fetch('https://httpbin.org/bytes/50000'); // Descarga 50KB
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const totalBytes = parseInt(response.headers.get('content-length') || '0', 10);
        let bytesLoaded = 0;

        const reader = response.body.getReader();
        const stream = new ReadableStream({
            async start(controller) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;

                    bytesLoaded += value.length;
                    const percentage = Math.round((bytesLoaded / totalBytes) * 100);

                    progress3_6.textContent = `${percentage}%`;
                    progressbar3_6.value = percentage;
                    output3_6.innerHTML = `<p>Descargado: ${bytesLoaded} de ${totalBytes} bytes (${percentage}%)</p>`;
                    controller.enqueue(value);
                }
                controller.close();
                reader.releaseLock();
                output3_6.innerHTML += '<p>¡Descarga finalizada!</p>';
                console.log("3.6 Progreso: Descarga completa.");
            }
        });
        // await new Response(stream).blob(); // Si necesitas el blob completo
    } catch (error) {
        output3_6.innerHTML = `<p style="color: red;">Error en descarga: ${error.message}</p>`;
        console.error("3.6 Progreso: Error durante la descarga:", error);
    }
}
trackDownloadProgress();


// =============================================================================
// TEMA: 3.7 Fetch: Abort (15/05/2024)
// Cancela una solicitud `fetch` en curso con `AbortController`.
// =============================================================================
const output3_7 = document.getElementById('output-3-7');
let currentAbortController = null;

function startLongFetch() {
    if (currentAbortController) currentAbortController.abort(); // Cancela anterior
    currentAbortController = new AbortController();
    const signal = currentAbortController.signal;

    output3_7.innerHTML = '<p>Iniciando fetch (5 segundos de retraso)...</p>';
    console.log("3.7 Fetch Abort: Fetch iniciado, se puede cancelar.");

    fetch('https://httpbin.org/delay/5', { signal })
        .then(response => response.ok ? response.json() : Promise.reject(`Error HTTP: ${response.status}`))
        .then(data => {
            output3_7.innerHTML = `<p style="color: green;">Fetch completado: ${JSON.stringify(data.args)}</p>`;
            console.log("3.7 Fetch Abort: Completado.", data);
            currentAbortController = null;
        })
        .catch(error => {
            if (error.name === 'AbortError') {
                output3_7.innerHTML = '<p style="color: orange;">Fetch fue cancelado.</p>';
                console.warn("3.7 Fetch Abort: Solicitud abortada.");
            } else {
                output3_7.innerHTML = `<p style="color: red;">Error en fetch: ${error.message}</p>`;
                console.error("3.7 Fetch Abort: Error:", error);
            }
            currentAbortController = null;
        });
}

function cancelLongFetch() {
    if (currentAbortController) {
        currentAbortController.abort();
        console.log("3.7 Fetch Abort: Señal de aborto enviada.");
    } else {
        output3_7.innerHTML = '<p style="color: gray;">No hay fetch activo para cancelar.</p>';
    }
}


// =============================================================================
// TEMA: 3.8 Fetch: Cross-Origin Requests (CORS) (15/05/2024)
// Demuestra una solicitud `fetch` a un origen cruzado (`CORS`) que sí permite la operación.
// =============================================================================
const corsOutput = document.getElementById('cors-output');

function fetchDataCORS() {
    corsOutput.innerHTML = 'Obteniendo datos de API externa...';
    console.log("3.8 Fetch CORS: Solicitud a API con CORS habilitado.");

    fetch('https://api.github.com/users/github') // GitHub API permite CORS
        .then(response => response.ok ? response.json() : Promise.reject(`Error HTTP: ${response.status}`))
        .then(data => {
            corsOutput.innerHTML = `
                <p><strong>Datos de GitHub (CORS):</strong></p>
                <p>Usuario: ${data.login}</p>
                <p>Repos públicos: ${data.public_repos}</p>
                <p>URL: <a href="${data.html_url}" target="_blank">${data.html_url}</a></p>
            `;
            console.log("3.8 Fetch CORS: Datos recibidos:", data);
        })
        .catch(error => {
            corsOutput.innerHTML = `<p style="color: red;">Error CORS: ${error.message}.<br>
                                    Verifica la configuración CORS del servidor.</p>`;
            console.error("3.8 Fetch CORS: Error:", error);
        });
}


// =============================================================================
// TEMA: 3.9 Fetch API (Conceptos Adicionales) (15/05/2024)
// Explora `Request` y `Response` como objetos de la `Fetch API`.
// =============================================================================
const output3_9 = document.getElementById('output-3-9');

const customRequest = new Request('https://jsonplaceholder.typicode.com/users/1', {
    method: 'GET',
    headers: { 'X-Custom-Header': 'MiValor' },
    cache: 'force-cache' // Forzar el uso de caché
});

console.log("3.9 Fetch API: Objeto Request personalizado:", customRequest);
output3_9.innerHTML += `<p>Creado un <code>Request</code> con encabezados y caché.</p>`;

fetch(customRequest)
    .then(response => {
        console.log("3.9 Fetch API: Objeto Response recibido:", response);
        output3_9.innerHTML += `<ul>
            <li>URL: ${response.url}</li>
            <li>Status: ${response.status} (${response.statusText})</li>
            <li>Headers: Content-Type: ${response.headers.get('Content-Type')}</li>
        </ul>`;
        return response.json();
    })
    .then(data => {
        console.log("3.9 Fetch API: Datos de usuario:", data);
        output3_9.innerHTML += `<p>Usuario: <em>${data.name}</em>, Email: <em>${data.email}</em></p>`;
    })
    .catch(error => {
        console.error("3.9 Fetch API: Error en conceptos adicionales:", error);
        output3_9.innerHTML += `<p style="color: red;">Error: ${error.message}</p>`;
    });


// =============================================================================
// TEMA: 3.10 Objetos URL (15/05/2024)
// Utiliza la interfaz `URL` para parsear, manipular y construir URLs.
// =============================================================================
const output3_10 = document.getElementById('output-3-10');

const sampleUrlString = 'http://localhost:3000/app/dashboard?user=guest&id=42#settings';
const urlObject = new URL(sampleUrlString);

console.log("3.10 Objetos URL: Original:", sampleUrlString);
output3_10.innerHTML += `<p><strong>URL Original:</strong> <code>${sampleUrlString}</code></p>`;

output3_10.innerHTML += `<ul>
    <li><strong>protocol:</strong> ${urlObject.protocol}</li>
    <li><strong>host:</strong> ${urlObject.host}</li>
    <li><strong>pathname:</strong> ${urlObject.pathname}</li>
    <li><strong>search:</strong> ${urlObject.search} (parámetros: user=${urlObject.searchParams.get('user')}, id=${urlObject.searchParams.get('id')})</li>
    <li><strong>hash:</strong> ${urlObject.hash}</li>
</ul>`;

console.log("3.10 Objetos URL: Host:", urlObject.host);
console.log("3.10 Objetos URL: Parámetro 'user':", urlObject.searchParams.get('user'));

// Modificar URL
urlObject.pathname = '/api/v1/data';
urlObject.searchParams.set('category', 'reports');
urlObject.hash = ''; // Eliminar fragmento

console.log("3.10 Objetos URL: Modificada:", urlObject.href);
output3_10.innerHTML += `<p><strong>URL Modificada:</strong> <code>${urlObject.href}</code></p>`;