
// IDENTIFICAR AVISO PELA URL

const parametrosAviso = new URLSearchParams(
    window.location.search
);

const idAviso = parametrosAviso.get("id");

const conteudo = document.getElementById("conteudo-aviso");

const avisoEncontrado = obterAvisos().find(
    aviso => String(aviso.id) === String(idAviso)
);

// CATEGORIAS

const nomesCategorias = {
    urgente: "Urgente",
    comunicado: "Comunicado",
    evento: "Evento",
    academico: "Acadêmico",
    informativo: "Informativo"
};

// EXIBIR AVISO

if (!avisoEncontrado) {

    const titulo = document.createElement("h2");
    titulo.textContent = "Comunicado não encontrado.";

    const texto = document.createElement("p");

    texto.textContent =
        "Este aviso pode ter sido removido ou não existe.";

    conteudo.replaceChildren(titulo, texto);

} else {

    document.title =
        avisoEncontrado.titulo + " | Portal Escolar";

    const categoria = document.createElement("span");

    categoria.className =
        "categoria " + avisoEncontrado.categoria;

    categoria.textContent =
        nomesCategorias[avisoEncontrado.categoria] || "Aviso";

    const titulo = document.createElement("h1");
    titulo.textContent = avisoEncontrado.titulo;

    const descricao = document.createElement("p");

    descricao.className = "detalhe-descricao";
    descricao.textContent = avisoEncontrado.descricao;

    const data = document.createElement("p");
    data.className = "detalhe-meta";

    const partes = avisoEncontrado.data.split("-");

    data.textContent =
        `Publicado em ${partes[2]}/${partes[1]}/${partes[0]}`;

    const autor = document.createElement("p");
    autor.className = "detalhe-autor";

    autor.textContent =
        "Responsável: " + avisoEncontrado.autor;

    const divisor = document.createElement("hr");

    const elementos = [
        categoria,
        titulo,
        data,
        divisor
    ];

    // IMAGEM DO AVISO

    if (avisoEncontrado.imagem) {

        const imagem = document.createElement("img");

        imagem.src = avisoEncontrado.imagem;
        imagem.alt = "Imagem do aviso: " + avisoEncontrado.titulo;

        imagem.className = "detalhe-imagem";

        elementos.push(imagem);

    }

    elementos.push(descricao, autor);

    conteudo.replaceChildren(...elementos);

}
