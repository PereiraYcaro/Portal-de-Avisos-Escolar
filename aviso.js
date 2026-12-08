
const avisosIniciais = [
    {
        id: 1,
        titulo: "Comunicado sobre o funcionamento da escola",
        descricao: "Atenção à comunidade escolar: confira as orientações sobre o funcionamento da instituição.",
        categoria: "comunicado",
        data: "2026-11-29",
        autor: "Direção Escolar"
    },
    {
        id: 2,
        titulo: "Evento escolar",
        descricao: "A escola realizará uma atividade especial para os estudantes. Em breve serão divulgadas mais informações.",
        categoria: "evento",
        data: "2026-11-28",
        autor: "Coordenação"
    },
    {
        id: 3,
        titulo: "Entrega de atividades",
        descricao: "Os estudantes devem ficar atentos aos prazos de entrega das atividades escolares.",
        categoria: "academico",
        data: "2026-11-27",
        autor: "Coordenação Pedagógica"
    },
    {
        id: 4,
        titulo: "Atenção: aviso importante",
        descricao: "Confira as orientações da administração escolar referentes às próximas atividades.",
        categoria: "urgente",
        data: "2026-11-29",
        autor: "Administração"
    },
    {
        id: 5,
        titulo: "Informações gerais",
        descricao: "Confira as atualizações e informações disponibilizadas pela instituição.",
        categoria: "informativo",
        data: "2026-11-26",
        autor: "Secretaria"
    }
];

/* =========================================
   RECUPERAR AVISOS
========================================= */

function obterAvisos() {

    const salvos = localStorage.getItem("avisos");

    if (salvos) {

        try {

            const dados = JSON.parse(salvos);

            if (Array.isArray(dados)) {
                return dados;
            }

        } catch (erro) {

            console.error("Erro ao carregar avisos:", erro);

        }

    }

    localStorage.setItem(
        "avisos",
        JSON.stringify(avisosIniciais)
    );

    return avisosIniciais;
}

/* =========================================
   FORMATAR DATA
========================================= */

function formatarData(data) {

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

/* =========================================
   NOMES DAS CATEGORIAS
========================================= */

const nomesCategorias = {
    urgente: "Urgente",
    comunicado: "Comunicado",
    evento: "Evento",
    academico: "Acadêmico",
    informativo: "Informativo"
};

/* =========================================
   EXIBIR AVISOS
========================================= */

function exibirAvisos(lista) {

    const area = document.getElementById("lista-avisos");
    const mensagem = document.getElementById("mensagem-vazia");

    if (!area) return;

    area.innerHTML = "";

    if (lista.length === 0) {

        if (mensagem) mensagem.hidden = false;

        return;

    }

    if (mensagem) mensagem.hidden = true;

    const ordenados = [...lista].sort((a, b) =>
        new Date(b.data) - new Date(a.data)
    );

    ordenados.forEach(aviso => {

        const card = document.createElement("article");
        card.className = "aviso-card";

        const topo = document.createElement("div");
        topo.className = "aviso-topo";

        const categoria = document.createElement("span");

        categoria.className =
            "categoria " + aviso.categoria;

        categoria.textContent =
            nomesCategorias[aviso.categoria] || "Aviso";

        const data = document.createElement("span");
        data.className = "aviso-data";
        data.textContent = formatarData(aviso.data);

        const titulo = document.createElement("h3");
        titulo.textContent = aviso.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = aviso.descricao;

        // IMAGEM DO AVISO

        if (aviso.imagem) {

            const imagem = document.createElement("img");

            imagem.src = aviso.imagem;
            imagem.alt = "Imagem do aviso: " + aviso.titulo;
            imagem.className = "aviso-imagem";

            imagem.loading = "lazy";

            card.appendChild(imagem);

        }

        const autor = document.createElement("span");
        autor.className = "aviso-autor";

        autor.textContent =
            "Publicado por: " + aviso.autor;

        const link = document.createElement("a");

        link.href =
            "aviso.html?id=" + encodeURIComponent(aviso.id);

        link.className = "ler-aviso";
        link.textContent = "Ler comunicado →";

        topo.append(categoria, data);

        card.append(
            topo,
            titulo,
            descricao,
            autor,
            link
        );

        area.appendChild(card);

    });

}

/* =========================================
   PESQUISAR E FILTRAR
========================================= */

function filtrarAvisos() {

    const campoPesquisa = document.getElementById("pesquisa");
    const campoFiltro = document.getElementById("filtro");

    if (!campoPesquisa || !campoFiltro) return;

    const pesquisa = campoPesquisa.value.toLowerCase();
    const filtro = campoFiltro.value;

    const resultado = obterAvisos().filter(aviso => {

        const correspondePesquisa =
            aviso.titulo.toLowerCase().includes(pesquisa) ||
            aviso.descricao.toLowerCase().includes(pesquisa) ||
            aviso.autor.toLowerCase().includes(pesquisa);

        const correspondeCategoria =
            filtro === "todos" ||
            aviso.categoria === filtro;

        return correspondePesquisa && correspondeCategoria;

    });

    exibirAvisos(resultado);

}

/* =========================================
   INICIALIZAÇÃO
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (!document.getElementById("lista-avisos")) return;

    document
        .getElementById("pesquisa")
        .addEventListener("input", filtrarAvisos);

    document
        .getElementById("filtro")
        .addEventListener("change", filtrarAvisos);

    exibirAvisos(obterAvisos());

});

/* =========================================
   ATUALIZAÇÃO AUTOMÁTICA
========================================= */

window.addEventListener("storage", function(event) {

    if (event.key === "avisos") {
        filtrarAvisos();
    }

});
