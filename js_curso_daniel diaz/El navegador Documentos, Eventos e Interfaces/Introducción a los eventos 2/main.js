// main.js - Prácticas de JavaScript: Document Object Model (DOM) - Eventos (Resumido)
// Fecha: 2024-07-30

document.addEventListener('DOMContentLoaded', () => { // Esperar a que el DOM esté listo

    // 2.1 Introducción a los eventos en el navegador
    // Añadir `addEventListener()` para reaccionar a acciones (eventos) del usuario.
    const btnSaludar = document.getElementById('btnSaludar');
    const resultado2_1 = document.getElementById('resultado2-1');

    btnSaludar.addEventListener('click', () => {
        resultado2_1.textContent = '¡Hola! Clic capturado.';
        btnSaludar.style.backgroundColor = '#880e4f';
        console.log('2.1: Botón de saludo clickeado.');
    });
    console.log('2.1: Escuchador de clic para btnSaludar inicializado.');


    // 2.2 Propagación y captura de eventos
    // Los eventos viajan por el DOM en 2 fases: Captura (arriba -> abajo) y Burbujeo (abajo -> arriba).
    const divAbuelo = document.getElementById('divAbuelo');
    const divPadre = document.getElementById('divPadre');
    const btnHijo = document.getElementById('btnHijo');
    const eventLog2_2 = document.getElementById('eventLog2-2');

    function logEvent(elementName, phase) {
        const entry = document.createElement('div');
        entry.textContent = `Evento '${elementName}' en fase de ${phase}.`;
        eventLog2_2.prepend(entry);
        console.log(`2.2: ${elementName} - ${phase}`);
    }

    // Escuchadores de CAPTURA (true)
    divAbuelo.addEventListener('click', () => logEvent('Abuelo', 'captura'), true);
    divPadre.addEventListener('click', () => logEvent('Padre', 'captura'), true);
    btnHijo.addEventListener('click', () => logEvent('Hijo', 'captura'), true);

    // Escuchadores de BURBUJEO (false o omitido)
    divAbuelo.addEventListener('click', () => logEvent('Abuelo', 'burbujeo'));
    divPadre.addEventListener('click', () => logEvent('Padre', 'burbujeo'));
    btnHijo.addEventListener('click', () => logEvent('Hijo', 'burbujeo'));
    console.log('2.2: Escuchadores para propagación (captura y burbujeo) inicializados.');


    // 2.3 Delegación de eventos
    // Un solo escuchador en un padre maneja eventos de muchos hijos, usando `event.target`.
    // Eficiente para listas dinámicas.
    const listaDelegacion = document.getElementById('listaDelegacion');
    const resultado2_3 = document.getElementById('resultado2-3');

    listaDelegacion.addEventListener('click', (event) => {
        if (event.target.tagName === 'LI') { // Solo reaccionar a clics en <li>
            const itemText = event.target.textContent;
            resultado2_3.textContent = `Clic en: "${itemText}" (data-item: ${event.target.dataset.item}).`;
            event.target.style.backgroundColor = '#e0f7fa';
            setTimeout(() => event.target.style.backgroundColor = '', 300);
            console.log(`2.3: Delegación - "${itemText}" clickeado.`);
        }
    });
    console.log('2.3: Escuchador para delegación de eventos en lista inicializado.');


    // 2.4 Acciones predeterminadas del navegador
    // `event.preventDefault()` detiene el comportamiento por defecto (ej. enviar formulario, ir a enlace).
    const myForm = document.getElementById('myForm');
    const nombreInput = document.getElementById('nombre');
    const formMessage = document.getElementById('formMessage');

    myForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Evitar envío del formulario
        if (nombreInput.value.trim() === '') {
            formMessage.textContent = '¡Ingresa tu nombre!';
            formMessage.style.color = 'red';
            console.warn('2.4: Envío bloqueado - nombre vacío.');
        } else {
            formMessage.textContent = `Formulario enviado (simulado) con: ${nombreInput.value}.`;
            formMessage.style.color = 'green';
            console.log(`2.4: Formulario simulado enviado.`);
        }
    });

    const enlaceBloqueado = document.getElementById('enlaceBloqueado');
    const resultado2_4_enlace = document.getElementById('resultado2-4-enlace');

    enlaceBloqueado.addEventListener('click', (event) => {
        event.preventDefault(); // Evitar navegación
        resultado2_4_enlace.textContent = '¡Navegación bloqueada!';
        console.log('2.4: Enlace bloqueado con preventDefault().');
    });
    console.log('2.4: Escuchadores para prevenir acciones predeterminadas inicializados.');


    // 2.5 Envío de eventos personalizados
    // `CustomEvent` y `dispatchEvent()` para crear y disparar eventos propios con datos (`detail`).
    // Útil para comunicación entre componentes.
    const btnCustomEvent = document.getElementById('btnCustomEvent');
    const resultado2_5 = document.getElementById('resultado2-5');
    const MY_CUSTOM_EVENT_NAME = 'customColorChange';

    // Escuchador para nuestro evento personalizado
    resultado2_5.addEventListener(MY_CUSTOM_EVENT_NAME, (event) => {
        const { color, message } = event.detail; // Acceder a datos personalizados
        resultado2_5.style.backgroundColor = color;
        resultado2_5.textContent = `Evento recibido: ${message} Color: ${color}.`;
        console.log(`2.5: Evento '${MY_CUSTOM_EVENT_NAME}' recibido.`, event.detail);
    });

    // Disparar el evento personalizado al hacer clic en el botón
    btnCustomEvent.addEventListener('click', () => {
        const customEvent = new CustomEvent(MY_CUSTOM_EVENT_NAME, {
            detail: { color: '#ffc1e3', message: 'El botón lo cambió.' },
            bubbles: true // Permite que el evento burbujee
        });
        resultado2_5.dispatchEvent(customEvent);
        console.log(`2.5: Evento '${MY_CUSTOM_EVENT_NAME}' disparado.`);
    });
    console.log('2.5: Escuchadores para eventos personalizados inicializados.');

}); // Fin DOMContentLoaded

// Función auxiliar para mostrar resultados en el HTML (igual que antes)
function displayOutput(elementId, content, isConsole = false) {
    const outputDiv = document.getElementById(elementId);
    if (outputDiv) {
        outputDiv.innerHTML = `<pre${isConsole ? ' class="console-output"' : ''}>${content}</pre>`;
    } else {
        console.error(`Elemento con ID "${elementId}" no encontrado.`);
    }
}