// main.js - Prácticas de JavaScript: Document Object Model (DOM) - Resumido
// Fecha: 2024-07-30

// Esperar a que el DOM esté completamente cargado.
document.addEventListener('DOMContentLoaded', () => {

    // 1.1 Entorno del navegador, especificaciones
    // JS en el navegador usa el objeto 'window' (global) y 'document' (HTML).
    console.log("--- 1.1 Entorno del navegador ---");
    console.log("Objeto 'window':", window);
    console.log("Objeto 'document':", document);
    displayOutput('output-1-1', "Revisa la consola para 'window' y 'document'.");


    // 1.2 Árbol del Modelo de Objetos del Documento (DOM)
    // El HTML se representa como un árbol de nodos (DOM). 'document' es la raíz.
    console.log("\n--- 1.2 Árbol DOM ---");
    const body = document.body;
    console.log("Elemento body:", body);
    console.log("Primer hijo de body:", body.firstElementChild); // Ej: <header>

    const nestedDiv = document.getElementById('nested-div-1-2');
    if (nestedDiv) {
        console.log("Padre del div anidado:", nestedDiv.parentNode);
        console.log("Tipo/Nombre de nodo:", nestedDiv.nodeType, nestedDiv.nodeName);
    }


    // 1.3 Recorriendo el DOM
    // Navegación: parentNode, children, first/lastElementChild, next/previousElementSibling.
    console.log("\n--- 1.3 Recorriendo DOM ---");
    const output1_3 = document.getElementById('output-1-3');
    if (output1_3) {
        console.log("Padre de output1_3:", output1_3.parentNode);
        console.log("Hijos (todos los nodos):", output1_3.childNodes);
        console.log("Hijos (solo elementos):", output1_3.children);
        if (output1_3.firstElementChild) {
            console.log("Primer elemento hijo:", output1_3.firstElementChild);
            console.log("Siguiente hermano:", output1_3.firstElementChild.nextElementSibling);
        }
    }


    // 1.4 Buscar: getElement*, querySelector*
    // Métodos para encontrar elementos: getElementById/ClassName/TagName (colecciones vivas)
    // y querySelector/All (selectores CSS, NodeList estática).
    console.log("\n--- 1.4 Buscar Elementos ---");
    const uniqueDiv = document.getElementById('unique-id-search');
    const searchItems = document.getElementsByClassName('search-item');
    const paragraphs = document.getElementsByTagName('p');
    const firstSearchItemQS = document.querySelector('.search-item');
    const allSearchItemsQS = document.querySelectorAll('.search-item');

    console.log("Por ID ('unique-id-search'):", uniqueDiv);
    console.log("Por Clase ('search-item'):", searchItems);
    console.log("Todos los <p>:", paragraphs);
    console.log("querySelector (primero '.search-item'):", firstSearchItemQS);
    console.log("querySelectorAll (todos '.search-item'):", allSearchItemsQS);

    displayOutput('output-1-4', `Elementos '.search-item' encontrados: ${searchItems.length}.
    Contenido de '#unique-id-search': "${uniqueDiv ? uniqueDiv.textContent : 'No encontrado'}"`);


    // 1.5 Propiedades del nodo: tipo, etiqueta y contenido
    // nodeType, nodeName/tagName, textContent (solo texto), innerHTML (HTML interno).
    console.log("\n--- 1.5 Propiedades de Nodo ---");
    const nodeP = document.getElementById('node-properties-p');
    if (nodeP) {
        console.log("nodeType:", nodeP.nodeType); // 1 para elemento
        console.log("tagName:", nodeP.tagName);   // P
        console.log("textContent:", nodeP.textContent);
        console.log("innerHTML:", nodeP.innerHTML);

        displayOutput('output-1-5', `
            <strong>tagName:</strong> ${nodeP.tagName}<br>
            <strong>textContent:</strong> "${nodeP.textContent}"<br>
            <strong>innerHTML:</strong> "${nodeP.innerHTML}"
        `);
        // setTimeout(() => { // Demostración de cambio de innerHTML
        //     nodeP.innerHTML = "Contenido <em>modificado</em>.";
        //     console.log("innerHTML modificado:", nodeP.innerHTML);
        // }, 1000);
    }


    // 1.6 Atributos y propiedades
    // Atributos HTML (getAttribute/setAttribute), Propiedades DOM (element.property).
    // dataset para atributos data-*.
    console.log("\n--- 1.6 Atributos y Propiedades ---");
    const myInput = document.getElementById('myInput');
    if (myInput) {
        console.log("Atributo 'value' (HTML):", myInput.getAttribute('value'));
        console.log("Propiedad 'value' (DOM):", myInput.value);
        console.log("Atributo 'data-custom':", myInput.dataset.custom);

        myInput.value = "Nuevo valor (prop)";
        myInput.setAttribute('value', 'Valor HTML (attr)');
        myInput.dataset.newAttr = "Dato extra";

        displayOutput('output-1-6', `
            Input 'value' (prop): "${myInput.value}"<br>
            Input 'value' (attr): "${myInput.getAttribute('value')}"<br>
            Input 'data-newAttr': "${myInput.dataset.newAttr}"
        `);
    }


    // 1.7 Modificando el documento
    // Crear (createElement), insertar (append, prepend, before, after),
    // eliminar (remove), reemplazar (replaceWith), clonar (cloneNode).
    console.log("\n--- 1.7 Modificando Documento ---");
    const list = document.getElementById('list-to-modify');
    const newItemsContainer = document.getElementById('new-elements-container');

    if (list && newItemsContainer) {
        const newItem = document.createElement('li');
        newItem.textContent = 'Añadido con JS';
        list.append(newItem); // Añadir al final

        const firstItem = document.createElement('li');
        firstItem.textContent = 'Inicio con prepend';
        list.prepend(firstItem); // Añadir al principio

        if (list.children.length > 2) list.children[2].after(document.createElement('li').textContent = 'Después del segundo'); // Después de un elemento

        if (list.children[1]) list.children[1].remove(); // Eliminar

        const replaced = document.createElement('li');
        replaced.textContent = 'Reemplazado';
        if (list.firstElementChild) list.firstElementChild.replaceWith(replaced); // Reemplazar

        const clonedList = list.cloneNode(true);
        clonedList.id = 'cloned-list';
        newItemsContainer.append(clonedList); // Clonar y añadir

        newItemsContainer.insertAdjacentHTML('beforeend', '<p>Insertado con <strong>insertAdjacentHTML</strong>.</p>');

        displayOutput('output-1-7', `<p>Lista modificada:</p>${list.outerHTML}<p>Contenedor:</p>${newItemsContainer.outerHTML}`);
    }


    // 1.8 Estilos y clases
    // element.style (estilos en línea), element.classList (add, remove, toggle, contains).
    console.log("\n--- 1.8 Estilos y Clases ---");
    const styledP = document.getElementById('styled-paragraph');
    if (styledP) {
        styledP.style.backgroundColor = '#e0f7fa';
        styledP.style.padding = '10px';
        styledP.classList.add('highlight'); // Añadir clase CSS

        // Toggle de clase (ejemplo visual)
        setInterval(() => styledP.classList.toggle('active-state'), 1500); // Activar/desactivar clase

        displayOutput('output-1-8', `El párrafo de arriba tiene estilos y sus clases cambian cada 1.5s.`);
    }


    // 1.9 Tamaño de elementos y desplazamiento
    // clientWidth/Height (contenido visible), offsetWidth/Height (con padding/borde),
    // scrollWidth/Height (contenido total), scrollTop/Left (posición de scroll).
    console.log("\n--- 1.9 Tamaño y Desplazamiento (Elementos) ---");
    const scrollDiv = document.getElementById('output-1-9');
    if (scrollDiv) {
        console.log("clientWidth:", scrollDiv.clientWidth, "offsetHeight:", scrollDiv.offsetHeight);
        console.log("scrollWidth:", scrollDiv.scrollWidth, "scrollHeight:", scrollDiv.scrollHeight);
        console.log("scrollTop:", scrollDiv.scrollTop);

        scrollDiv.scrollTop = 50; // Forzar scroll
        scrollDiv.addEventListener('scroll', () => console.log("ScrollDiv: scrollTop =", scrollDiv.scrollTop));

        displayOutput('output-1-9', `
            <strong>clientWidth:</strong> ${scrollDiv.clientWidth}px<br>
            <strong>offsetHeight:</strong> ${scrollDiv.offsetHeight}px<br>
            <strong>scrollTop:</strong> ${scrollDiv.scrollTop}px (inicial)<br>
            <p class="note">Intenta hacer scroll para ver los cambios en consola.</p>
        `);
    }


    // 1.10 Tamaño de ventana y desplazamiento
    // window.innerWidth/innerHeight (viewport), window.pageX/YOffset (scroll de la página).
    console.log("\n--- 1.10 Tamaño y Desplazamiento (Ventana) ---");
    const output1_10 = document.getElementById('output-1-10');
    if (output1_10) {
        const updateWindowInfo = () => {
            console.log("Ancho/Alto Viewport:", window.innerWidth, window.innerHeight);
            console.log("Scroll Página:", window.pageXOffset, window.pageYOffset);
            output1_10.innerHTML = `
                <strong>Viewport:</strong> ${window.innerWidth}x${window.innerHeight}px<br>
                <strong>Scroll Y:</strong> ${window.pageYOffset}px<br>
                <p class="note">Redimensiona/haz scroll para ver cambios en consola.</p>
            `;
        };
        updateWindowInfo();
        window.addEventListener('resize', updateWindowInfo);
        window.addEventListener('scroll', updateWindowInfo);
    }


    // 1.11 Coordenadas
    // getBoundingClientRect() (coordenadas relativas al viewport: top, left, width, height).
    // Relativas al documento = relativas al viewport + scroll de la página.
    console.log("\n--- 1.11 Coordenadas ---");
    const coordButton = document.getElementById('coord-button');
    if (coordButton) {
        coordButton.addEventListener('click', () => {
            const rect = coordButton.getBoundingClientRect();
            console.log("BoundingClientRect:", rect);
            const docTop = rect.top + window.pageYOffset;
            const docLeft = rect.left + window.pageXOffset;

            displayOutput('output-1-11', `
                <strong>Viewport:</strong> Top: ${rect.top.toFixed(2)}px, Left: ${rect.left.toFixed(2)}px<br>
                <strong>Documento:</strong> Top: ${docTop.toFixed(2)}px, Left: ${docLeft.toFixed(2)}px<br>
                <p class="note">Las coordenadas del documento son fijas; las del viewport cambian con el scroll.</p>
            `);
        });
    }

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