// main.js - Manejo de Datos Binarios y Archivos en el Navegador

// ==========================================================
// TEMA: 2.1 ArrayBuffer y Vistas Binarias (15/05/2024)
// ==========================================================
// ArrayBuffer: Memoria cruda para datos binarios de longitud fija.
// TypedArrays (ej. Uint8Array, Uint16Array) y DataView: Vistas para manipular esos bytes.

const output2_1 = document.getElementById('output-2-1');
const console2_1 = document.getElementById('console-2-1');
let consoleLog2_1 = "";
const appendConsole2_1 = (msg) => { consoleLog2_1 += msg + "\n"; console2_1.textContent = consoleLog2_1; console.log(msg); };

appendConsole2_1("2.1 ArrayBuffer y Vistas Binarias:");

const buffer = new ArrayBuffer(24); // Buffer de 24 bytes
appendConsole2_1(`Buffer de ${buffer.byteLength} bytes.`);

const view8 = new Uint8Array(buffer); // Vista de 8 bits sin signo
appendConsole2_1(`Vista Uint8Array (bytes): ${view8.length} elementos. Contenido: ${view8}`);

view8[0] = 150;
view8[1] = 75;
view8[2] = 25;
view8[10] = 200;
appendConsole2_1(`Después de escribir: ${view8}`);
appendConsole2_1(`Byte en pos 0: ${view8[0]}`);

const view16 = new Uint16Array(buffer); // Vista de 16 bits sin signo
appendConsole2_1(`\nVista Uint16Array (words): ${view16.length} elementos.`);
// view16[0] usa view8[0] y view8[1]. En little-endian: 75 * 256 + 150 = 19350
view16[0] = 19350;
appendConsole2_1(`Word en pos 0 (Uint16): ${view16[0]}`);
appendConsole2_1(`Uint8Array actualizado: ${view8}`); // Muestra el efecto del cambio en view16

const dataView = new DataView(buffer); // DataView: control preciso de offset y endianness
appendConsole2_1(`\nDataView: permite leer/escribir con offset/endianness.`);
dataView.setFloat32(4, 3.14159, true); // Escribe un float de 32 bits en offset 4 (little-endian)
appendConsole2_1(`Uint8Array tras DataView (float en offset 4): ${view8}`);
appendConsole2_1(`Float32 en offset 4: ${dataView.getFloat32(4, true)}`);

output2_1.innerHTML = `
    <p><code>ArrayBuffer</code> (24 bytes) y sus vistas:</p>
    <p><code>Uint8Array</code>, <code>Uint16Array</code> y <code>DataView</code> demuestran acceso de bajo nivel y cómo
       manipular el mismo dato binario de distintas formas. Revisa la consola para detalles.</p>
`;


// ==========================================================
// TEMA: 2.2 TextDecoder y TextEncoder (15/05/2024)
// ==========================================================
// TextEncoder: Convierte string JS (UTF-16) a bytes (Uint8Array, UTF-8).
// TextDecoder: Convierte bytes (Uint8Array) a string JS con codificación específica.

const output2_2 = document.getElementById('output-2-2');
const console2_2 = document.getElementById('console-2-2');
let consoleLog2_2 = "";
const appendConsole2_2 = (msg) => { consoleLog2_2 += msg + "\n"; console2_2.textContent = consoleLog2_2; console.log(msg); };

appendConsole2_2("2.2 TextDecoder y TextEncoder:");

const originalText = "Programación web moderna con JavaScript. ¡Genial! ✨";
appendConsole2_2(`Texto original: "${originalText}"`);

const encoder = new TextEncoder(); // Por defecto, UTF-8
const encodedBytes = encoder.encode(originalText);
appendConsole2_2(`\nCodificado a UTF-8 (${encodedBytes.length} bytes): [${encodedBytes.join(', ')}]`);

const decoder = new TextDecoder("utf-8");
const decodedText = decoder.decode(encodedBytes);
appendConsole2_2(`Decodificado de UTF-8: "${decodedText}"`);

// Simulación con otra codificación (TextEncoder solo es UTF-8, TextDecoder soporta más)
const latin1Data = new Uint8Array([80, 114, 111, 103, 114, 97, 109, 97, 99, 105, 243, 110]); // 'Programación' en Latin-1
const latin1Decoder = new TextDecoder("iso-8859-1");
appendConsole2_2(`\nBytes (Latin-1) decodificados: "${latin1Decoder.decode(latin1Data)}"`);

output2_2.innerHTML = `
    <p>Codificación de: <code>"${originalText}"</code> a <code>Uint8Array</code> (UTF-8) con <code>TextEncoder</code>.</p>
    <p>Decodificación inversa con <code>TextDecoder</code>. Crucial para manejar texto en binario.</p>
    <p>Verifica la consola para los bytes y la decodificación con diferentes encodings.</p>
`;


// ==========================================================
// TEMA: 2.3 Blob (Binary Large Object) (15/05/2024)
// ==========================================================
// Blob: Representa datos binarios inmutables y sin formato.
// Útil para archivos, imágenes, URLs descargables.

const output2_3 = document.getElementById('output-2-3');
const console2_3 = document.getElementById('console-2-3');
const downloadBlobButton = document.getElementById('downloadBlobButton');
let consoleLog2_3 = "";
const appendConsole2_3 = (msg) => { consoleLog2_3 += msg + "\n"; console2_3.textContent = consoleLog2_3; console.log(msg); };

appendConsole2_3("2.3 Blob:");

const fileParts = [
    'Mi archivo de prueba.\n',
    'Contiene texto y algunos datos binarios:\n',
    new Uint8Array([0x48, 0x65, 0x6C, 0x6C, 0x6F]) // "Hello" en bytes
];
const myBlob = new Blob(fileParts, { type: 'application/octet-stream;charset=utf-8' });

appendConsole2_3(`Blob creado. Tamaño: ${myBlob.size} bytes. Tipo: ${myBlob.type}`);

// Leer el Blob para verificar su contenido
const readerBlob = new FileReader();
readerBlob.onload = () => {
    appendConsole2_3(`\nContenido del Blob leído:\n"${readerBlob.result.substring(0, 100)}"`);
};
readerBlob.readAsText(myBlob);

const blobObjURL = URL.createObjectURL(myBlob); // URL temporal para el Blob
appendConsole2_3(`\nURL para Blob: ${blobObjURL}`);

downloadBlobButton.onclick = () => {
    const a = document.createElement('a');
    a.href = blobObjURL;
    a.download = 'descarga_binaria.bin';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobObjURL); // Liberar memoria
    appendConsole2_3("Descarga iniciada. URL revocada.");
};

output2_3.innerHTML = `
    <p>Se ha creado un <code>Blob</code> con texto y bytes (tamaño: ${myBlob.size} bytes).</p>
    <p>Haz clic en "Descargar Blob (texto)" para probar. La URL del Blob fue generada.</p>
    <p>Consola para el contenido leído y URL.</p>
`;


// ==========================================================
// TEMA: 2.4 File y FileReader (15/05/2024)
// ==========================================================
// File: Extiende Blob con metadatos del sistema de archivos (nombre, fecha).
// FileReader: API para leer contenido de archivos (o Blobs) de forma asincrónica.

const output2_4 = document.getElementById('output-2-4');
const console2_4 = document.getElementById('console-2-4');
const fileInput = document.getElementById('fileInput');
let consoleLog2_4 = "";
const appendConsole2_4 = (msg) => { consoleLog2_4 += msg + "\n"; console2_4.textContent = consoleLog2_4; console.log(msg); };

appendConsole2_4("2.4 File y FileReader:");

fileInput.addEventListener('change', (event) => {
    const files = event.target.files;
    if (files.length === 0) { appendConsole2_4("Ningún archivo seleccionado."); output2_4.innerHTML = "<p>Ningún archivo seleccionado.</p>"; return; }

    const selectedFile = files[0];
    appendConsole2_4(`\nArchivo: ${selectedFile.name}`);
    appendConsole2_4(`Tipo: ${selectedFile.type}`);
    appendConsole2_4(`Tamaño: ${selectedFile.size} bytes`);
    appendConsole2_4(`Modificado: ${new Date(selectedFile.lastModified).toLocaleDateString()}`);

    const reader = new FileReader();

    reader.onload = (e) => {
        const content = e.target.result;
        appendConsole2_4(`\nContenido (extracto):\n"${content.substring(0, 150)}..."`);
        output2_4.innerHTML = `
            <p><strong>Archivo:</strong> ${selectedFile.name}</p>
            <p><strong>Tipo:</strong> ${selectedFile.type}</p>
            <p><strong>Tamaño:</strong> ${selectedFile.size} bytes</p>
            <p><strong>Contenido:</strong><pre style="white-space: pre-wrap; word-break: break-all; background-color: #f0f8ff; padding: 10px; max-height: 120px; overflow-y: auto;">${content.substring(0, 400).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}${content.length > 400 ? '...' : ''}</pre></p>
            <p>Consola para más detalles.</p>
        `;
    };

    reader.onerror = () => {
        appendConsole2_4(`Error de lectura: ${reader.error.message}`);
        output2_4.innerHTML = `<p style="color: red;">Error: ${reader.error.message}</p>`;
    };

    appendConsole2_4(`Leyendo archivo como texto (UTF-8)...`);
    reader.readAsText(selectedFile, 'UTF-8'); // Leer como texto
    // Otras opciones: readAsDataURL(), readAsArrayBuffer()
});

output2_4.innerHTML = `
    <p>Usa "Selecciona un archivo" y elige un .txt o .js.</p>
    <p>Verás los metadatos del <code>File</code> y parte de su contenido con <code>FileReader</code>.</p>
`;