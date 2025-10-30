// main.js - Gestión de Ventanas y Seguridad Web

// ------------------------------------------------------------------------------
// 6.1 Ventanas Emergentes y Métodos (15/05/2024)
// Abre y gestiona nuevas ventanas/pestañas. Permite controlar su tamaño y posición.
// Almacena la referencia para interacción.
// ------------------------------------------------------------------------------
let popupWindow = null; // Referencia a la ventana emergente

document.getElementById('openNewWindowBtn').addEventListener('click', () => {
    popupWindow = window.open('about:blank', '_blank', 'width=500,height=350,left=100,top=100');

    if (popupWindow) {
        document.getElementById('windowOpenOutput').innerHTML = `
            Ventana abierta: <code>${popupWindow.name}</code>.<br>
            Mira la consola para la referencia.
        `;
        popupWindow.document.write(`
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <title>Ventana secundaria</title>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #e6f7ff; padding: 20px; text-align: center; }
                    h2 { color: #2874a6; }
                    button { background-color: #2874a6; color: white; border: none; padding: 10px 18px; border-radius: 4px; cursor: pointer; font-size: 1em; }
                    button:hover { background-color: #1f618d; }
                </style>
            </head>
            <body>
                <h2>Hola desde la ventana secundaria</h2>
                <p>Esta ventana fue creada por la principal.</p>
                <p id="messageFromParent">Esperando mensaje...</p>
                <button id="sendMessageToParentBtn">Responder</button>
                <script>
                    document.getElementById('sendMessageToParentBtn').addEventListener('click', () => {
                        window.opener.postMessage('¡Recibido! ¿Qué tal?', window.location.origin);
                    });
                    window.addEventListener('message', (event) => {
                        if (event.origin === window.location.origin) {
                            document.getElementById('messageFromParent').textContent = 'Mensaje del padre: ' + event.data;
                        }
                    });
                </script>
            </body>
            </html>
        `);
        popupWindow.document.close();
        console.log('Ventana secundaria creada:', popupWindow);
    } else {
        document.getElementById('windowOpenOutput').textContent = '¡La ventana emergente fue bloqueada!';
    }
});

document.getElementById('closeOpenedWindowBtn').addEventListener('click', () => {
    if (popupWindow && !popupWindow.closed) {
        popupWindow.close();
        document.getElementById('windowOpenOutput').textContent = 'Ventana secundaria cerrada.';
        document.getElementById('windowMessageOutput').textContent = '';
        document.getElementById('receivedMessagesOutput').textContent = 'Ningún mensaje recibido.';
        console.log('Ventana cerrada.');
    } else {
        document.getElementById('windowOpenOutput').textContent = 'No hay ventana secundaria abierta.';
    }
});

// ------------------------------------------------------------------------------
// 6.2 Comunicación entre Ventanas (15/05/2024)
// Utiliza postMessage() para intercambio seguro de datos entre ventanas del mismo origen.
// Se enfatiza la verificación de event.origin por seguridad.
// ------------------------------------------------------------------------------
window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin) {
        console.warn('Mensaje de origen desconocido:', event.origin);
        return;
    }
    document.getElementById('receivedMessagesOutput').innerHTML += `<div>Recibido: <em>${event.data}</em></div>`;
    console.log('Mensaje de secundaria:', event.data);
});

document.getElementById('sendMessageToNewWindowBtn').addEventListener('click', () => {
    if (popupWindow && !popupWindow.closed) {
        popupWindow.postMessage('¡Saludos desde la principal!', window.location.origin);
        document.getElementById('windowMessageOutput').textContent = 'Mensaje enviado a la secundaria.';
        console.log('Mensaje a secundaria: "¡Saludos desde la principal!"');
    } else {
        document.getElementById('windowMessageOutput').textContent = 'Ventana secundaria no disponible.';
    }
});

// ------------------------------------------------------------------------------
// 6.3 Ataque de Secuestro de Clics (Clickjacking) (15/05/2024)
// Explica el Clickjacking, donde se engaña al usuario para que haga clic en un iframe oculto.
// Detalla las defensas: encabezados X-Frame-Options (o CSP frame-ancestors) y scripts frame-busting.
// -------------------------------------------------