// main.js - Prácticas de Expresiones Regulares (Resumido)
// Fecha: 2024-07-30

// Función auxiliar para mostrar resultados en el HTML
function displayOutput(elementId, content, isConsole = false) {
    const outputDiv = document.getElementById(elementId);
    if (outputDiv) {
        outputDiv.innerHTML = `<pre${isConsole ? ' class="console-output"' : ''}>${content}</pre>`;
    } else {
        console.error(`Elemento con ID "${elementId}" no encontrado.`);
    }
}

// 7.1 Patrones y banderas (i, g)
{
    const regex = /ciudad/i; // Patrón 'ciudad', ignora mayúsculas/minúsculas
    const str = "La Ciudad de México.";
    const result = regex.test(str);
    console.log("7.1 Patrones y banderas:", result);
    displayOutput('output-7-1', `"/ciudad/i" en "${str}": ${result}`);
}

// 7.2 Clases de caracteres (\d, \s, \w)
{
    const regex = /\d{2}\s\w{3}/; // 2 dígitos, espacio, 3 alfanuméricos
    const str = "ID: 45 ABC.";
    const result = regex.test(str);
    console.log("7.2 Clases de caracteres:", result);
    displayOutput('output-7-2', `"/\\d{2}\\s\\w{3}/" en "${str}": ${result}`);
}

// 7.3 Unicode: bandera "u" y clase \p{...}
{
    const regex = /\p{Script=Greek}/u; // Coincide con caracteres griegos
    const str = "Alpha y Omega (Ω)";
    const result = regex.test(str);
    console.log("7.3 Unicode:", result);
    displayOutput('output-7-3', `"/\\p{Script=Greek}/u" en "${str}": ${result}`);
}

// 7.4 Anclas: inicio ^ y final $ de cadena
{
    const regex = /^Inicio$/; // Coincide solo con la cadena "Inicio"
    const str1 = "Inicio";
    const str2 = "No Inicio";
    console.log("7.4 Anclas (^$):", regex.test(str1), regex.test(str2));
    displayOutput('output-7-4', `"${str1}": ${regex.test(str1)}\n"${str2}": ${regex.test(str2)}`);
}

// 7.5 Modo multilínea de anclas ^ $, bandera "m"
{
    const regex = /^Fin/m; // Busca "Fin" al inicio de cualquier línea
    const str = "Inicio\nMedio\nFin.";
    const result = str.match(regex);
    console.log("7.5 Modo multilínea:", result);
    displayOutput('output-7-5', `"/^Fin/m" en "${str}": ${result ? result[0] : 'No encontrado'}`);
}

// 7.6 Límite de palabra: \b
{
    const regex = /\bweb\b/i; // Coincide con "web" como palabra completa
    const str1 = "Desarrollo web.";
    const str2 = "Sitio webmaster.";
    console.log("7.6 Límite de palabra:", regex.test(str1), regex.test(str2));
    displayOutput('output-7-6', `"${str1}": ${regex.test(str1)}\n"${str2}": ${regex.test(str2)}`);
}

// 7.7 Escapando, caracteres especiales
{
    const regex = /pregunta\?/i; // Coincide con "pregunta?" literalmente
    const str = "Es una pregunta?";
    const result = regex.test(str);
    console.log("7.7 Escapando:", result);
    displayOutput('output-7-7', `"/pregunta\\?/" en "${str}": ${result}`);
}

// 7.8 Conjuntos y rangos [...]
{
    const regex = /[aeiou]/g; // Busca todas las vocales minúsculas
    const str = "Programacion";
    const result = str.match(regex);
    console.log("7.8 Conjuntos y rangos:", result);
    displayOutput('output-7-8', `Vocales en "${str}": [${result.join(', ')}]`);
}

// 7.9 Cuantificadores +, *, ? y {n}
{
    const str = "aaabbcdefg";
    const plus = str.match(/a+/); // ["aaa"]
    const star = str.match(/b*/); // ["bbb"]
    const question = "colou?r".match(/colou?r/); // ["colour"]
    const exact = "123456".match(/\d{3}/); // ["123"]
    console.log("7.9 Cuantificadores: +", plus, "*", star, "?", question, "{n}", exact);
    displayOutput('output-7-9', `+ en "${str}": [${plus}]\n* en "${str}": [${star}]\n? en "colou?r": [${question}]\n{n} en "123456": [${exact}]`);
}

// 7.10 Cuantificadores codiciosos y perezosos
{
    const str = "<tag>dato1</tag><tag>dato2</tag>";
    const greedy = str.match(/<.*>/); // ["<tag>dato1</tag><tag>dato2</tag>"]
    const lazy = str.match(/<.*?>/g); // ["<tag>", "</tag>", "<tag>", "</tag>"]
    console.log("7.10 Codicioso:", greedy, "Perezoso:", lazy);
    displayOutput('output-7-10', `Codicioso: ${greedy[0]}\nPerezoso: [${lazy.join(', ')}]`);
}

// 7.11 Grupos de captura
{
    const regex = /(\d{4})-(\d{2})-(\d{2})/; // Captura año, mes, día
    const str = "Fecha: 2024-07-30";
    const match = str.match(regex);
    let output = `Completa: ${match[0]}\n`;
    if (match) output += `Año: ${match[1]}, Mes: ${match[2]}, Día: ${match[3]}`;
    console.log("7.11 Grupos de captura:", match);
    displayOutput('output-7-11', output);
}

// 7.12 Referencias inversas en patrones: \N
{
    const regex = /(["'])(.*?)\1/; // Coincide texto con comillas de apertura/cierre iguales
    const str = "Entre 'comillas' simples.";
    const match = str.match(regex);
    console.log("7.12 Referencias inversas:", match);
    displayOutput('output-7-12', `Texto capturado: ${match ? match[2] : 'No encontrado'}`);
}

// 7.13 Alternancia (O) |
{
    const regex = /manzana|pera|uva/g; // Coincide con "manzana" O "pera" O "uva"
    const str = "Me gusta la manzana y la uva.";
    const result = str.match(regex);
    console.log("7.13 Alternancia (|):", result);
    displayOutput('output-7-13', `Coincidencias: [${result.join(', ')}]`);
}

// 7.14 Lookahead y lookbehind
{
    // Lookahead positivo: Números seguidos de "USD"
    const regexAhead = /\d+(?=USD)/g;
    const strAhead = "Costo 250USD o 100EUR.";
    const resultAhead = strAhead.match(regexAhead);

    // Lookbehind positivo: Palabras precedidas por "Autor: "
    const regexBehind = /(?<=Autor: )\w+/g;
    const strBehind = "Escrito por Autor: Juan.";
    const resultBehind = strBehind.match(regexBehind);

    console.log("7.14 Lookahead:", resultAhead, "Lookbehind:", resultBehind);
    displayOutput('output-7-14', `Lookahead: [${resultAhead}]\nLookbehind: [${resultBehind}]`);
}

// 7.15 Backtracking catastrófico
{
    let output = `<strong>Explicación:</strong> Patrones como <code>(a+)+</code> o <code>(.*a){10}</code> pueden ser muy lentos en cadenas largas. Evite cuantificadores anidados o adyacentes que puedan coincidir con el mismo texto de muchas maneras.`;
    console.log("7.15 Backtracking catastrófico: (Ver HTML)");
    displayOutput('output-7-15', output);
}

// 7.16 Indicador adhesivo "y", buscando en una posición
{
    const regex = /\w+/y;
    const str = "Palabra Uno Dos";
    let output = `Cadena: "${str}"\n`;

    let match1 = regex.exec(str); // "Palabra"
    output += `1er match: ${match1 ? match1[0] : 'No'}. lastIndex: ${regex.lastIndex}\n`;

    regex.lastIndex = 8; // Posición de 'U' en "Uno"
    let match2 = regex.exec(str); // "Uno"
    output += `2do match: ${match2 ? match2[0] : 'No'}. lastIndex: ${regex.lastIndex}\n`;
    regex.lastIndex = 0; // Resetear para otros usos

    console.log("7.16 Indicador adhesivo (y):", match1, match2);
    displayOutput('output-7-16', output);
}

// 7.17 Métodos de RegExp y String
{
    const text = "Hola Mundo, el Mundo es genial.";
    const re = /Mundo/g;
    let output = `Texto: "${text}"\n`;

    // test()
    output += `test(): ${re.test(text)}\n`;
    re.lastIndex = 0;

    // exec()
    let execMatches = [];
    let current;
    while ((current = re.exec(text)) !== null) execMatches.push(current[0]);
    output += `exec() (todos): [${execMatches}]\n`;
    re.lastIndex = 0;

    // match()
    output += `match(): [${text.match(re)}]\n`;

    // matchAll()
    if (typeof text.matchAll === 'function') {
        const all = Array.from(text.matchAll(re)).map(m => m[0]);
        output += `matchAll(): [${all}]\n`;
    }

    // split()
    output += `split(): [${text.split(re).map(s => `"${s}"`)}]\n`;

    // search()
    output += `search(): ${text.search(re)}\n`;

    // replace()
    output += `replace(): "${text.replace(re, "Planeta")}"\n`;
    re.lastIndex = 0;

    console.log("7.17 Métodos de RegExp y String: (Ver HTML)");
    displayOutput('output-7-17', output);
}