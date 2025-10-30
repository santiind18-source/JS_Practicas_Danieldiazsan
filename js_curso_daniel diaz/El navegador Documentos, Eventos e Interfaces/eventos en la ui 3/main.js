// main.js - Prácticas de Eventos en la UI (Resumido)
// Fecha: 2024-07-30

document.addEventListener('DOMContentLoaded', () => {

    // 3.1 Eventos del Mouse (click, mousedown, mouseup, mousemove, contextmenu)
    // Captura interacciones básicas del mouse, accede a `event.clientX/Y`.
    const mouseEventArea = document.getElementById('mouseEventArea');
    const mouseEventResult = document.getElementById('mouseEventResult');
    let moveCount = 0;

    mouseEventArea.addEventListener('click', (e) => {
        mouseEventResult.innerHTML += `<p>Click en (${e.clientX}, ${e.clientY})</p>`;
    });
    mouseEventArea.addEventListener('mousedown', () => mouseEventResult.innerHTML += `<p style="color: blue;">Mouse DOWN</p>`);
    mouseEventArea.addEventListener('mouseup', () => mouseEventResult.innerHTML += `<p style="color: green;">Mouse UP</p>`);
    mouseEventArea.addEventListener('mousemove', (e) => {
        moveCount++;
        mouseEventResult.innerHTML = `<p>Mouse MOVE #${moveCount} en (${e.clientX}, ${e.clientY})</p>`;
    });
    mouseEventArea.addEventListener('contextmenu', (e) => {
        e.preventDefault(); // Bloquear menú contextual
        mouseEventResult.innerHTML += `<p style="color: red;">¡Menú contextual bloqueado!</p>`;
    });
    mouseEventResult.innerHTML = "<p><em>Haz clic o mueve el mouse sobre el cuadro.</em></p>";
    console.log('3.1: Eventos de mouse inicializados.');


    // 3.2 Moviendo el mouse: mouseover/out, mouseenter/leave
    // `mouseover/out` burbujean desde hijos; `mouseenter/leave` no.
    const hoverAreaOverOut = document.getElementById('hoverAreaOverOut');
    const hoverAreaEnterLeave = document.getElementById('hoverAreaEnterLeave');
    const hoverEventResult = document.getElementById('hoverEventResult');

    hoverAreaOverOut.addEventListener('mouseover', (e) => {
        hoverEventResult.innerHTML = `<p style="color: darkmagenta;">[mouseover] Entró en: ${e.target.nodeName}</p>`;
    });
    hoverAreaOverOut.addEventListener('mouseout', (e) => {
        hoverEventResult.innerHTML = `<p style="color: darkmagenta;">[mouseout] Salió de: ${e.target.nodeName}</p>`;
    });
    hoverAreaEnterLeave.addEventListener('mouseenter', () => {
        hoverEventResult.innerHTML = `<p style="color: darkcyan;">[mouseenter] Entró en contenedor.</p>`;
    });
    hoverAreaEnterLeave.addEventListener('mouseleave', () => {
        hoverEventResult.innerHTML = `<p style="color: darkcyan;">[mouseleave] Salió del contenedor.</p>`;
    });
    hoverEventResult.innerHTML = "<p><em>Mueve el mouse sobre los cuadros y sus hijos.</em></p>";
    console.log('3.2: Eventos de hover inicializados.');


    // 3.3 Arrastrar y Soltar con eventos del ratón
    // Simula Drag & Drop con `mousedown`, `mousemove`, `mouseup` y coordenadas.
    const draggableBox = document.getElementById('draggableBox');
    const dropzoneArea = document.getElementById('dropzoneArea');
    const dragDropResult = document.getElementById('dragDropResult');

    let isDragging = false, offsetX, offsetY;

    draggableBox.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - draggableBox.getBoundingClientRect().left;
        offsetY = e.clientY - draggableBox.getBoundingClientRect().top;
        draggableBox.style.position = 'absolute';
        draggableBox.style.zIndex = '1000';
        dragDropResult.innerHTML = "<p>¡Arrastrando el cuadro!</p>";
        console.log('3.3: Inicio de arrastre.');
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        draggableBox.style.left = (e.clientX - offsetX) + 'px';
        draggableBox.style.top = (e.clientY - offsetY) + 'px';

        const { left, right, top, bottom } = dropzoneArea.getBoundingClientRect();
        const overDropzone = e.clientX > left && e.clientX < right && e.clientY > top && e.clientY < bottom;
        dropzoneArea.classList.toggle('hovered', overDropzone);
    });

    document.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const { left, right, top, bottom } = dropzoneArea.getBoundingClientRect();
        const { left: boxLeft, right: boxRight, top: boxTop, bottom: boxBottom } = draggableBox.getBoundingClientRect();

        const droppedInZone = boxLeft < right && boxRight > left && boxTop < bottom && boxBottom > top;

        if (droppedInZone) {
            dragDropResult.innerHTML = "<p style='color: green;'>¡Cuadro soltado en la zona!</p>";
            draggableBox.style.backgroundColor = '#4CAF50';
            draggableBox.textContent = "¡Soltado!";
        } else {
            dragDropResult.innerHTML = "<p style='color: orange;'>Cuadro soltado fuera de la zona.</p>";
            draggableBox.style.backgroundColor = '#d81b60'; // Restaurar color
            draggableBox.textContent = "Arrastrame";
        }
        dropzoneArea.classList.remove('hovered');
        console.log('3.3: Fin de arrastre.');
    });
    console.log('3.3: Funcionalidad de arrastrar y soltar inicializada.');


    // 3.4 Eventos de puntero (pointerdown, pointermove, pointerup, pointerenter, pointerleave)
    // Unifica mouse, stylus y touch. `event.pointerType` para detectar el tipo.
    const pointerEventArea = document.getElementById('pointerEventArea');
    const pointerEventResult = document.getElementById('pointerEventResult');

    pointerEventArea.addEventListener('pointerdown', (e) => {
        pointerEventResult.innerHTML = `<p style="color: blue;">Pointer DOWN. Tipo: ${e.pointerType}</p>`;
    });
    pointerEventArea.addEventListener('pointerup', (e) => {
        pointerEventResult.innerHTML = `<p style="color: green;">Pointer UP. Tipo: ${e.pointerType}</p>`;
    });
    pointerEventArea.addEventListener('pointerenter', (e) => {
        pointerEventResult.innerHTML += `<p style="color: purple;">Pointer ENTER. Tipo: ${e.pointerType}</p>`;
    });
    pointerEventArea.addEventListener('pointerleave', (e) => {
        pointerEventResult.innerHTML += `<p style="color: maroon;">Pointer LEAVE. Tipo: ${e.pointerType}</p>`;
    });
    pointerEventResult.innerHTML = "<p><em>Interactúa para ver eventos de puntero.</em></p>";
    console.log('3.4: Eventos de puntero inicializados.');


    // 3.5 Teclado: keydown y keyup
    // `keydown` (presionar), `keyup` (soltar). `event.key`, `event.code`, `event.shiftKey/ctrlKey/altKey`.
    const keyboardEventArea = document.getElementById('keyboardEventArea');
    const keyboardEventResult = document.getElementById('keyboardEventResult');

    keyboardEventArea.focus(); // Intentar enfocar
    keyboardEventArea.addEventListener('keydown', (e) => {
        keyboardEventResult.innerHTML = `<p style="color: darkblue;">KEYDOWN: '${e.key}' (Code: '${e.code}')</p>`;
        if (e.code === 'Space') e.preventDefault(); // Evitar scroll
    });
    keyboardEventArea.addEventListener('keyup', (e) => {
        keyboardEventResult.innerHTML += `<p style="color: darkgreen;">KEYUP: '${e.key}'</p>`;
    });
    keyboardEventResult.innerHTML = "<p><em>Haz clic y presiona teclas.</em></p>";
    console.log('3.5: Eventos de teclado inicializados.');


    // 3.6 Desplazamiento (Scroll)
    // `window.addEventListener('scroll')`. `window.scrollY` para posición.
    // Útil para cargar contenido, animar, etc.
    const scrollEventResult = document.getElementById('scrollEventResult');
    let scrollCount = 0;
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        scrollCount++;
        const currentScrollY = window.scrollY;
        const direction = currentScrollY > lastScrollY ? '(Abajo)' : currentScrollY < lastScrollY ? '(Arriba)' : '';
        scrollEventResult.innerHTML = `<p>Scrolls: ${scrollCount} ${direction} (Pos Y: ${currentScrollY.toFixed(0)}px)</p>`;
        lastScrollY = currentScrollY;
    });
    scrollEventResult.innerHTML = "<p><em>Desplaza la página para ver el contador.</em></p>";
    console.log('3.6: Eventos de scroll inicializados.');

}); // Fin DOMContentLoaded