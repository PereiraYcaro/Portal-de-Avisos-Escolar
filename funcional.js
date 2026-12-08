
import { db } from "./firebase.js";

import {
    collection,
    query,
    orderBy,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const listaNoticias = document.getElementById("listaNoticias");

const campoPesquisa = document.getElementById("campoPesquisa");

const filtroCategoria = document.getElementById("filtroCategoria");

let noticias = JSON.parse(localStorage.getItem("noticias")) || [];

mostrarNoticias(noticias);

window.addEventListener("storage", function(event) {
    if (event.key === "noticias") {
        noticias = JSON.parse(event.newValue) || [];
        mostrarNoticias(noticias);
    }
});

onSnapshot(consulta, (snapshot) => {

    noticias = snapshot.docs.map(documento => ({
        id: documento.id,
        ...documento.data()
    }));

    mostrarNoticias();

}, (erro) => {

    console.error("Erro ao carregar notícias:", erro);

    listaNoticias.textContent =
        "Não foi possível carregar as notícias.";

});

// Exibir notícias
function mostrarNoticias() {

    listaNoticias.innerHTML = "";

    const pesquisa = campoPesquisa.value.toLowerCase();

    const categoriaSelecionada = filtroCategoria.value;

    const resultado = noticias.filter(noticia => {

        const correspondePesquisa =
            noticia.titulo.toLowerCase().includes(pesquisa) ||
            noticia.conteudo.toLowerCase().includes(pesquisa);

        const correspondeCategoria =
            !categoriaSelecionada ||
            noticia.categoria === categoriaSelecionada;

        return correspondePesquisa && correspondeCategoria;

    });

    if (resultado.length === 0) {

        listaNoticias.textContent = "Nenhuma notícia encontrada.";

        return;
    }

    resultado.forEach(noticia => {

        const card = document.createElement("article");

        card.className = "card-noticia";

        const img = document.createElement("img");

        img.src = noticia.imagem || 
            "https://placehold.co/600x400?text=Portal+Escolar";

        img.alt = "Imagem da notícia";

        img.onerror = () => {
            img.onerror = null;
            img.src =
                "https://placehold.co/600x400?text=Portal+Escolar";
        };

        const conteudo = document.createElement("div");

        conteudo.className = "conteudo-noticia";

        const categoria = document.createElement("span");

        categoria.className = "categoria";

        categoria.textContent = noticia.categoria;

        const titulo = document.createElement("h3");

        titulo.textContent = noticia.titulo;

        const data = document.createElement("p");

        data.className = "data";

        const dataFormatada = noticia.criadoEm
            ? noticia.criadoEm.toDate().toLocaleDateString("pt-BR")
            : "";

        data.textContent = "Publicado em: " + dataFormatada;

        const resumo = document.createElement("p");

        resumo.textContent =
            noticia.conteudo.length > 120
                ? noticia.conteudo.substring(0, 120) + "..."
                : noticia.conteudo;

        const botao = document.createElement("button");

        botao.textContent = "Ler notícia";

        botao.addEventListener("click", () => {

            alert(noticia.titulo + "\n\n" + noticia.conteudo);

        });

        conteudo.append(
            categoria,
            titulo,
            data,
            resumo,
            botao
        );

        card.append(img, conteudo);

        listaNoticias.appendChild(card);

    });

}

// Pesquisa e filtros
campoPesquisa.addEventListener("input", mostrarNoticias);

filtroCategoria.addEventListener("change", mostrarNoticias);
