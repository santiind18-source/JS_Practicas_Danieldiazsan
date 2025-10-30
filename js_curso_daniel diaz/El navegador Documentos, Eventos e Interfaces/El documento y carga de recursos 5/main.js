// main.js

// TEMA: 5.1 Página: DOMContentLoaded, load, beforeunload, unload — 02/05/2024
// Este bloque explora los eventos del ciclo de vida de un documento HTML.

document.addEventListener('DOMContentLoaded', () => {
    // DOMContentLoaded: El DOM está listo. Ideal para inicializar la UI que no depende de todos los recursos.
    const output51 = document.getElementById('output-5-1');
    if (output51) output51.innerHTML += `<p><strong>DOMContentLoaded</strong>: El DOM está listo. ${new Date().toLocaleTimeString()}</p>`;
    console.log('5.1 DOMContentLoaded: El DOM ha sido completamente cargado.');
});

window.addEventListener('load', () => {
    // load: La página entera y todos sus recursos (imágenes, CSS) han cargado. Útil para tareas que requieren todos los recursos.
    const output51 = document.getElementById('output-5-1');
    if (output51) output51.innerHTML += `<p><strong>load</strong>: Todos los recursos han cargado. ${new Date().toLocaleTimeString()}</p>`;
    console.log('5.1 Load: Todos los recursos de la página han terminado de cargar.');
});

window.addEventListener('beforeunload', (event) => {
    // beforeunload: Se dispara justo antes de que el usuario abandone la página. Permite confirmar la salida.
    const message = '¡Tienes cambios sin guardar! ¿Estás seguro de que quieres salir?';
    event.returnValue = message; // Estándar de confirmación
    return message; // Para navegadores antiguos
});

window.addEventListener('unload', () => {
    // unload: Se dispara cuando el documento está a punto de ser descargado. Menos fiable para guardar datos; mejor para limpiar recursos.
    console.log('5.1 Unload: La página está a punto de ser descargada.');
});


// TEMA: 5.2 Scripts: async, defer — 02/05/2024
// Demuestra cómo los atributos 'async' y 'defer' en <script> afectan la carga y ejecución.

console.log('5.2 main.js (defer): Se está ejecutando main.js.');
// Aprendí:
// - Normal: Bloquea el renderizado.
// - defer: Descarga en paralelo, ejecuta después del parsing HTML, en orden. Ideal para scripts dependientes del DOM.
// - async: Descarga en paralelo, ejecuta tan pronto como esté listo, sin orden garantizado. Ideal para scripts independientes.

const output52 = document.getElementById('output-5-2');
if (output52) {
    output52.innerHTML += `<p><strong>main.js (defer)</strong>: Ejecutado. ${new Date().toLocaleTimeString()}</p>`;
}


// TEMA: 5.3 Carga de recursos: onload y onerror — 02/05/2024
// Ilustra el manejo de carga exitosa (onload) y errores (onerror) al cargar recursos dinámicamente.

const imgElement = document.getElementById('test-image');
const imageStatus = document.getElementById('image-status');
const scriptStatus = document.getElementById('script-status');

// Cargar una imagen y manejar su estado
if (imgElement && imageStatus) {
    imgElement.addEventListener('load', () => {
        // onload: Se dispara cuando la imagen se carga correctamente.
        imageStatus.textContent = `La imagen ha cargado correctamente (${imgElement.src}). ${new Date().toLocaleTimeString()}`;
        imgElement.style.display = 'block';
    });

    imgElement.addEventListener('error', () => {
        // onerror: Se dispara si hay un error al cargar la imagen.
        imageStatus.textContent = `¡Error al cargar la imagen! ${new Date().toLocaleTimeString()}`;
        imgElement.style.display = 'none';
    });

    imgElement.src = 'https://picsum.photos/200/300'; // Imagen de prueba
}

// Cargar un script dinámicamente y manejar su estado
if (scriptStatus) {
    const dynamicScript = document.createElement('script');
    dynamicScript.src = 'dynamic-script.js'; // Script de prueba

    dynamicScript.onload = () => {
        // onload: Se dispara cuando el script se carga y ejecuta.
        scriptStatus.textContent = `Script dinámico "${dynamicScript.src}" cargado y ejecutado. ${new Date().toLocaleTimeString()}`;
        if (typeof dynamicScriptFunction === 'function') dynamicScriptFunction();
    };

    dynamicScript.onerror = () => {
        // onerror: Se dispara si hay un error al cargar el script.
        scriptStatus.textContent = `¡Error al cargar el script dinámico "${dynamicScript.src}"! ${new Date().toLocaleTimeString()}`;
    };

    document.head.appendChild(dynamicScript);
}

// Contenido para async-script.js (async) y dynamic-script.js (dinámico) debe crearse por separado.
// async-script.js: console.log('5.2 async-script.js: Se ejecuta asíncronamente.');
// dynamic-script.js: console.log('5.3 dynamic-script.js: Script cargado dinámicamente.'); function dynamicScriptFunction() { console.log('5.3 Función dinámica ejecutada.'); }