// main.js - Código del curso JavaScript.info

// =======================================================================
// TEMA: 6.1 Mutation Observer - 22/05/2024
// Demuestra el uso de MutationObserver para reaccionar a cambios en el DOM.
// Observa adiciones/eliminaciones de nodos, cambios de atributos y contenido de texto.
// =======================================================================
console.log("--- TEMA 6.1 Mutation Observer ---");

const targetElement = document.getElementById('targetElement');

// Configuración para observar atributos, hijos, subárbol y datos de caracteres.
const config = { attributes: true, childList: true, subtree: true, characterData: true };

// Callback que se ejecuta ante las mutaciones.
const callback = function(mutationsList, observer) {
    for(const mutation of mutationsList) {
        if (mutation.type === 'childList') console.log('Nodos hijos añadidos/eliminados.', mutation);
        else if (mutation.type === 'attributes') console.log(`Atributo '${mutation.attributeName}' modificado.`, mutation);
        else if (mutation.type === 'characterData') console.log('Contenido de texto cambiado.', mutation);
    }
};

// Crea e inicia el observador en el elemento objetivo.
const observer = new MutationObserver(callback);
observer.observe(targetElement, config);
console.log('Mutation Observer iniciado para "targetElement".');

// Funciones para provocar cambios y probar el observador
function changeContent() {
    console.log('--- Cambiando contenido de texto ---');
    const span = targetElement.querySelector('.dynamic-span');
    if (span) span.textContent = 'Contenido cambiado: ' + new Date().toLocaleTimeString();
}

function addAttribute() {
    console.log('--- Añadiendo atributo ---');
    targetElement.setAttribute('data-timestamp', new Date().getTime());
}

function addChild() {
    console.log('--- Añadiendo nodo hijo ---');
    const newDiv = document.createElement('div');
    newDiv.textContent = 'Nuevo hijo: ' + Math.random().toFixed(2);
    targetElement.appendChild(newDiv);
}

// =======================================================================
// TEMA: 6.2 Selection y Range - 22/05/2024
// Explora las APIs Selection y Range para interactuar con el texto seleccionado.
// Selection representa el texto seleccionado por el usuario; Range un fragmento del DOM.
// =======================================================================
console.log("\n--- TEMA 6.2 Selection y Range ---");

function getSelectionInfo() {
    const selection = window.getSelection();
    console.log('--- Información de la Selección Actual ---');
    if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        console.log('Selección actual:', selection.toString());
        console.log('Inicio:', range.startContainer, 'Offset:', range.startOffset);
        console.log('Fin:', range.endContainer, 'Offset:', range.endOffset);
    } else {
        console.log('No hay selección activa.');
    }
}

function createAndSelectRange() {
    console.log('--- Creando y Seleccionando Rango Programáticamente ---');
    const selectableText = document.getElementById('selectableText');
    const range = document.createRange();

    range.setStart(selectableText, 0); // Inicio del párrafo
    range.setEnd(selectableText, selectableText.childNodes.length); // Final del párrafo

    const selection = window.getSelection();
    selection.removeAllRanges(); // Limpiar selecciones existentes
    selection.addRange(range);   // Añadir el nuevo rango
    console.log('Rango programático creado y seleccionado.');
}

// =======================================================================
// TEMA: 6.3 Loop de eventos: microtareas y macrotareas - 22/05/2024
// Explica y demuestra el Event Loop, diferenciando entre microtareas (Promesas)
// y macrotareas (setTimeout). Las microtareas tienen mayor prioridad.
// =======================================================================
console.log("\n--- TEMA 6.3 Loop de eventos: microtareas y macrotareas ---");

const eventLoopOutput = document.getElementById('eventLoopOutput');
let outputLog = "";

function logToOutput(message) {
    outputLog += message + '\n';
    eventLoopOutput.textContent = outputLog;
    console.log(message);
}

function runEventLoopDemo() {
    outputLog = ""; // Limpiar salida
    eventLoopOutput.textContent = "";

    logToOutput('1. Inicio del script sincrónico');

    setTimeout(() => {
        logToOutput('5. Macrotarea: setTimeout (0ms)');
    }, 0);

    Promise.resolve().then(() => {
        logToOutput('3. Microtarea: Promesa resuelta 1');
    }).then(() => {
        logToOutput('4. Microtarea: Promesa resuelta 2');
    });

    logToOutput('2. Fin del script sincrónico');

    setTimeout(() => {
        logToOutput('6. Macrotarea: setTimeout (otro)');
    }, 0);
}

logToOutput("Presiona 'Iniciar Demostración' y abre la consola (F12) para ver el orden.");