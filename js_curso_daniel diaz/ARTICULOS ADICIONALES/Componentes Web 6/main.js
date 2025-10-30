// main.js - Web Components (Custom Elements, Shadow DOM, Templates, Slots, Styling)

// ===================================================================================
// TEMA: 6.1 Desde la altura orbital (15/05/2024)
// Introducción a Web Components: HTML reutilizable y encapsulado.
// Pilares: Custom Elements, Shadow DOM, HTML Templates.
// ===================================================================================
console.log("6.1 Web Components: Iniciando exploración de pilares.");
// (Concepto, no código ejecutable directo)


// ===================================================================================
// TEMA: 6.2 Elementos personalizados (15/05/2024)
// Crea y registra un elemento HTML propio (`HTMLElement`, `customElements.define`).
// ===================================================================================

// --- Elemento <mi-saludo> ---
class MiSaludo extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });
        const name = this.getAttribute('nombre') || 'Mundo';
        shadowRoot.innerHTML = `<style>p{color:blue;}</style><p>¡Hola, ${name}!</p>`;
    }
    static get observedAttributes() { return ['nombre']; }
    attributeChangedCallback(name, oldVal, newVal) {
        if (name === 'nombre') this.shadowRoot.querySelector('p').textContent = `¡Hola, ${newVal}!`;
    }
}
customElements.define('mi-saludo', MiSaludo);

// --- Elemento <mi-card> ---
class MiCard extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });
        const title = this.getAttribute('titulo') || 'Card';
        const content = this.getAttribute('contenido') || 'Contenido de la tarjeta.';
        shadowRoot.innerHTML = `
            <style>div{border:1px solid #ddd;padding:10px;} h4{color:#333;}</style>
            <div><h4>${title}</h4><p>${content}</p></div>
        `;
    }
}
customElements.define('mi-card', MiCard);


// ===================================================================================
// TEMA: 6.3 Shadow DOM (15/05/2024)
// Encapsula estilos y estructura de un componente para aislamiento (`attachShadow`).
// ===================================================================================
const shadowHost = document.getElementById('shadow-host-ejemplo');
const shadowRoot = shadowHost.attachShadow({ mode: 'open' });

shadowRoot.innerHTML = `
    <style>
        p { color: green; font-weight: bold; }
        button { background-color: limegreen; color: white; padding: 5px; border: none;}
    </style>
    <p>Texto encapsulado en Shadow DOM.</p>
    <button>Clic en Shadow</button>
`;
shadowRoot.querySelector('button').addEventListener('click', () => alert('Clic en Shadow DOM!'));
console.log("6.3 Shadow DOM: Contenido y estilos encapsulados.");


// ===================================================================================
// TEMA: 6.4 Elemento template (15/05/2024)
// Define un fragmento de HTML inactivo (`<template>`) para clonar y reutilizar.
// ===================================================================================
const templateElement = document.createElement('template');
templateElement.innerHTML = `
    <style>div{background-color:#e0f7fa;border:1px solid #00bcd4;padding:10px;}</style>
    <div><h4>Desde Template</h4><p>Contenido clonado y reutilizable.</p></div>
`;

// Insertar en el DOM principal
document.getElementById('template-ejemplo-container').appendChild(templateElement.content.cloneNode(true));

// Usar en Custom Element
class MiComponenteConTemplate extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).appendChild(templateElement.content.cloneNode(true));
    }
}
customElements.define('mi-componente-con-template', MiComponenteConTemplate);
console.log("6.4 Elemento template: Contenido de template insertado.");


// ===================================================================================
// TEMA: 6.5 Shadow DOM slots, composición (15/05/2024)
// Proyecta contenido del Light DOM al Shadow DOM usando `<slot>`.
// ===================================================================================
// class MiContenedorSlot extends HTMLElement {
    // constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });
        shadowRoot.innerHTML = `
            <style>
                .wrapper{border:2px dashed pink;padding:15px;}
                ::slotted(h4[slot="titulo"]){color:darkred;}
                ::slotted(p){font-style:italic;}
            </style>
            // <div class="wrapper">