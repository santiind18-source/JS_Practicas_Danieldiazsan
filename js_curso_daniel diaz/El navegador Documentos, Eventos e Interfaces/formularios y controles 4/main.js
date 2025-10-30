// Este script demuestra propiedades y métodos de formularios, eventos de foco, y eventos de interacción de texto en JavaScript.

// TEMA: 4.1 Propiedades y Métodos de Formularios — 20/07/2024
// Accede y manipula formularios y sus elementos (inputs) usando el DOM.
document.addEventListener('DOMContentLoaded', () => {
    const miFormulario = document.getElementById('miFormulario');
    const resultado4_1 = document.getElementById('resultado4-1');

    if (miFormulario) {
        // Acceso al formulario por ID
        console.log('Formulario por ID:', miFormulario);
        // Acceso a todos los elementos del formulario (inputs, etc.)
        console.log('Elementos del formulario:', miFormulario.elements);
        // Acceso a un input por su atributo 'name'
        const nombreInput = miFormulario.elements.nombreUsuario;
        const emailInput = miFormulario.emailUsuario;
        console.log('Input Nombre:', nombreInput.value);
        console.log('Input Email:', emailInput.value);

        // Modifica el valor de un input
        emailInput.value = 'nuevo.email@example.com';
        console.log('Nuevo Email:', emailInput.value);

        // Muestra propiedades del formulario como 'method' y 'action'
        console.log('Método del formulario:', miFormulario.method);
        console.log('Acción del formulario:', miFormulario.action);

        // Previene el envío por defecto del formulario y muestra los valores
        miFormulario.addEventListener('submit', (event) => {
            event.preventDefault();
            resultado4_1.innerHTML = `<p>Formulario 4.1 procesado. Nombre: <strong>${miFormulario.nombreUsuario.value}</strong>, Email: <strong>${miFormulario.emailUsuario.value}</strong></p>`;
        });
    }
});


// TEMA: 4.2 Enfocado: enfoque/desenfoque — 20/07/2024
// Demuestra los eventos 'focus' (cuando un elemento recibe foco) y 'blur' (cuando lo pierde).
document.addEventListener('DOMContentLoaded', () => {
    const inputFocus1 = document.getElementById('inputFocus1');
    const inputFocus2 = document.getElementById('inputFocus2');
    const resultado4_2 = document.getElementById('resultado4-2');

    let logFocusBlur = (message) => { // Función para registrar eventos de foco/desenfoque
        const p = document.createElement('p');
        p.textContent = message;
        resultado4_2.appendChild(p);
        resultado4_2.scrollTop = resultado4_2.scrollHeight;
    };

    if (inputFocus1 && inputFocus2) {
        // Evento 'focus': Se dispara cuando el input recibe el foco
        inputFocus1.addEventListener('focus', () => {
            logFocusBlur('Campo 1: ¡Foco!');
            inputFocus1.style.backgroundColor = '#fff3e0';
        });

        // Evento 'blur': Se dispara cuando el input pierde el foco
        inputFocus1.addEventListener('blur', () => {
            logFocusBlur('Campo 1: Desenfoque.');
            inputFocus1.style.backgroundColor = 'white';
        });

        inputFocus2.addEventListener('focus', () => {
            logFocusBlur('Campo 2: ¡Foco!');
            inputFocus2.style.backgroundColor = '#fff3e0';
        });

        inputFocus2.addEventListener('blur', () => {
            logFocusBlur('Campo 2: Desenfoque.');
            inputFocus2.style.backgroundColor = 'white';
        });

        // inputFocus1.focus(); // Opcional: enfocar programáticamente al cargar
    }
});


// TEMA: 4.3 Eventos: change, input, cut, copy, paste — 20/07/2024
// Explora eventos de interacción de texto: 'change', 'input', 'cut', 'copy', 'paste'.
document.addEventListener('DOMContentLoaded', () => {
    const areaTextoChange = document.getElementById('areaTextoChange');
    const inputInput = document.getElementById('inputInput');
    const inputCopyPaste = document.getElementById('inputCopyPaste');
    const resultado4_3 = document.getElementById('resultado4-3');

    let logEvent = (elementId, eventType, value = '') => { // Función para registrar eventos
        const p = document.createElement('p');
        p.textContent = `[${elementId}] Evento '${eventType}' - Valor: "${value}"`;
        resultado4_3.appendChild(p);
        resultado4_3.scrollTop = resultado4_3.scrollHeight;
    };

    if (areaTextoChange && inputInput && inputCopyPaste) {
        // Evento 'change': Se dispara cuando el valor cambia Y el elemento pierde el foco.
        areaTextoChange.addEventListener('change', (event) => {
            logEvent('areaTextoChange', 'change', event.target.value);
        });

        // Evento 'input': Se dispara inmediatamente con cada cambio de valor (tecleo, pegado, etc.).
        inputInput.addEventListener('input', (event) => {
            logEvent('inputInput', 'input', event.target.value);
        });

        // Evento 'cut': Se dispara al cortar contenido.
        inputCopyPaste.addEventListener('cut', (event) => {
            logEvent('inputCopyPaste', 'cut', `Texto cortado: ${window.getSelection().toString()}`);
        });

        // Evento 'copy': Se dispara al copiar contenido.
        inputCopyPaste.addEventListener('copy', (event) => {
            logEvent('inputCopyPaste', 'copy', `Texto copiado: ${window.getSelection().toString()}`);
        });

        // Evento 'paste': Se dispara al pegar contenido.
        inputCopyPaste.addEventListener('paste', (event) => {
            const pastedText = event.clipboardData.getData('text');
            logEvent('inputCopyPaste', 'paste', `Texto pegado: ${pastedText}`);
        });
    }
});


// TEMA: 4.4 Formularios: evento y método submit — 20/07/2024
// Demuestra cómo manejar el evento 'submit' de un formulario y el método `form.submit()`.
document.addEventListener('DOMContentLoaded', () => {
    const formSubmit = document.getElementById('formSubmit');
    const btnSubmitJS = document.getElementById('btnSubmitJS');
    const resultado4_4 = document.getElementById('resultado4-4');

    if (formSubmit && btnSubmitJS) {
        // Evento 'submit': Se dispara al enviar el formulario. 'event.preventDefault()' detiene el envío predeterminado.
        formSubmit.addEventListener('submit', (event) => {
            event.preventDefault(); // Crucial para detener la recarga de la página.
            const valorCampo = document.getElementById('campoSubmit').value;
            resultado4_4.innerHTML = `<p><strong>Evento 'submit' manejado:</strong> El formulario intentó enviarse.</p>
                                     <p>Dato: <strong>${valorCampo}</strong></p>
                                     <p>Envío prevenido.</p>`;
        });

        // Método form.submit(): Envía el formulario programáticamente.
        // Importante: Este método NO dispara el evento 'submit'.
        btnSubmitJS.addEventListener('click', () => {
            resultado4_4.innerHTML = `<p><strong>Método <code>form.submit()</code> llamado:</strong></p>
                                     <p>¡Atención! <code>form.submit()</code> NO dispara el evento 'submit'.</p>
                                     <p>Si no se previniera, la página se recargaría.</p>`;
            // formSubmit.submit(); // Si se descomenta, y no hay preventDefault, recargaría la página.
        });
    }
});