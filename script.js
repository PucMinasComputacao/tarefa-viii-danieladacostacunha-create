// ======================================
// CATÁLOGO DE FILMES E SÉRIES
// ======================================

// B.1 - Definição dos dados (JSON)

const catalogo = [
    {
        id: 1,
        titulo: "Breaking Bad",
        tipo: "serie",
        ano: 2008,
        generos: ["Drama", "Crime"],
        nota: 9.9,
        assistido: true
    },
    {
        id: 2,
        titulo: "Interestelar",
        tipo: "filme",
        ano: 2014,
        generos: ["Ficção Científica", "Drama"],
        nota: 9.5,
        assistido: true
    },
    {
        id: 3,
        titulo: "Stranger Things",
        tipo: "serie",
        ano: 2016,
        generos: ["Suspense", "Fantasia"],
        nota: 8.8,
        assistido: false
    },
    {
        id: 4,
        titulo: "O Poderoso Chefão",
        tipo: "filme",
        ano: 1972,
        generos: ["Crime", "Drama"],
        nota: 9.8,
        assistido: true
    },
    {
        id: 5,
        titulo: "The Last of Us",
        tipo: "serie",
        ano: 2023,
        generos: ["Drama", "Ação"],
        nota: 9.2,
        assistido: false
    },
    {
        id: 6,
        titulo: "Vingadores: Ultimato",
        tipo: "filme",
        ano: 2019,
        generos: ["Ação", "Aventura"],
        nota: 8.9,
        assistido: true
    }
];

// ======================================
// B.2 - Acesso e leitura dos dados
// ======================================

console.log("Catálogo completo:");
console.log(catalogo);

// Título do primeiro item
console.log("Primeiro título:", catalogo[0].titulo);

// Ano do último item
console.log("Ano do último item:", catalogo[catalogo.length - 1].ano);

// Segundo gênero do terceiro item
if (catalogo[2].generos.length >= 2) {
    console.log("Segundo gênero do terceiro item:", catalogo[2].generos[1]);
} else {
    console.log("O terceiro item possui apenas um gênero.");
}

// ======================================
// B.3 - Iterações com iterators
// ======================================

// A) forEach
console.log("=== LISTAGEM DE TÍTULOS ===");
catalogo.forEach(function (item) {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

// B) map
const titulosEmCaixaAlta = catalogo.map(function (item) {
    return item.titulo.toUpperCase();
});

console.log("=== TÍTULOS EM MAIÚSCULO ===");
console.log(titulosEmCaixaAlta);

// C) filter
const naoAssistidos = catalogo.filter(function (item) {
    return item.assistido === false;
});

console.log("Quantidade de não assistidos:", naoAssistidos.length);

// D) find
const itemNotaAlta = catalogo.find(function (item) {
    return item.nota >= 9;
});

if (itemNotaAlta) {
    console.log(
        `Primeiro item com nota >= 9: ${itemNotaAlta.titulo} (${itemNotaAlta.nota})`
    );
} else {
    console.log("Nenhum item com nota maior ou igual a 9.");
}

// E) reduce
const somaNotas = catalogo.reduce(function (acumulador, item) {
    return acumulador + item.nota;
}, 0);

const mediaGeral = somaNotas / catalogo.length;

const assistidos = catalogo.filter(function (item) {
    return item.assistido === true;
});

const somaAssistidos = assistidos.reduce(function (acumulador, item) {
    return acumulador + item.nota;
}, 0);

const mediaAssistidos = somaAssistidos / assistidos.length;

console.log("Média geral:", mediaGeral.toFixed(2));
console.log("Média dos assistidos:", mediaAssistidos.toFixed(2));

// F) some e every
const existeAntigo = catalogo.some(function (item) {
    return item.ano < 2000;
});

const todosTemGenero = catalogo.every(function (item) {
    return item.generos.length > 0;
});

console.log("Existe item anterior a 2000?", existeAntigo);
console.log("Todos possuem pelo menos um gênero?", todosTemGenero);

// ======================================
// B.4 - Saída na tela (DOM)
// ======================================

const output = document.getElementById("output");

// Quantidade de filmes
const quantidadeFilmes = catalogo.filter(function (item) {
    return item.tipo === "filme";
}).length;

// Quantidade de séries
const quantidadeSeries = catalogo.filter(function (item) {
    return item.tipo === "serie";
}).length;

// Ranking Top 3
const ranking = [...catalogo]
    .sort(function (a, b) {
        return b.nota - a.nota;
    })
    .slice(0, 3);

// Montando HTML do ranking
let rankingHTML = "";

ranking.forEach(function (item) {
    rankingHTML += `<li>${item.titulo} - ${item.nota}</li>`;
});

// Inserindo no HTML
output.innerHTML = `
    <h2>Resumo do Catálogo</h2>

    <p><strong>Total de itens:</strong> ${catalogo.length}</p>

    <p><strong>Filmes:</strong> ${quantidadeFilmes}</p>

    <p><strong>Séries:</strong> ${quantidadeSeries}</p>

    <p><strong>Não assistidos:</strong> ${naoAssistidos.length}</p>

    <p><strong>Média geral:</strong> ${mediaGeral.toFixed(2)}</p>

    <h3>Top 3 Maiores Notas</h3>

    <ol>
        ${rankingHTML}
    </ol>
`;