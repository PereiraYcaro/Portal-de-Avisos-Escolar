
/* =========================================
   PROTEGER PÁGINA
========================================= */

if (!verificarLogin()) {
    throw new Error("Acesso não autorizado.");
}

/* =========================================
   IDENTIFICAR SE É EDIÇÃO
========================================= */

const parametros = new URLSearchParams(window.location.search);
const idEdicao = parametros.get("id");

const formulario = document.getElementById("form-aviso");

const campoTitulo = document.getElementById("titulo");
const campoDescricao = document.getElementById("descricao");
const campoCategoria = document.getElementById("categoria");
const campoData = document.getElementById("data");
const campoAutor = document.getElementById("autor");

const campoImagem = document.getElementById("imagem");
const previewImagem = document.getElementById("preview-imagem");
const areaPreview = document.getElementById("area-preview");
const botaoRemoverImagem = document.getElementById("remover-imagem");

let imagemAtual = null;
let imagemRemovida = false;

/* =========================================
   DATA ATUAL
========================================= */

function dataAtual() {

    const agora = new Date();

    const ano = agora.getFullYear();
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const dia = String(agora.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

/* =========================================
   MOSTRAR PRÉ-VISUALIZAÇÃO
========================================= */

function mostrarPreview(imagem) {

    if (!imagem) {
        previewImagem.src = "";
        areaPreview.hidden = true;
        return;
    }

    previewImagem.src = imagem;
    areaPreview.hidden = false;
}

/* =========================================
   COMPRIMIR IMAGEM
========================================= */

function comprimirImagem(arquivo) {

    return new Promise((resolve, reject) => {

        const leitor = new FileReader();

        leitor.onload = function(evento) {

            const imagem = new Image();

            imagem.onload = function() {

                const limiteLargura = 1200;
                const limiteAltura = 900;

                let largura = imagem.width;
                let altura = imagem.height;

                const escala = Math.min(
                    limiteLargura / largura,
                    limiteAltura / altura,
                    1
                );

                largura = Math.round(largura * escala);
                altura = Math.round(altura * escala);

                const canvas = document.createElement("canvas");

                canvas.width = largura;
                canvas.height = altura;

                const contexto = canvas.getContext("2d");

                contexto.fillStyle = "#FFFFFF";
                contexto.fillRect(0, 0, largura, altura);

                contexto.drawImage(
                    imagem,
                    0,
                    0,
                    largura,
                    altura
                );

                const resultado = canvas.toDataURL(
                    "image/jpeg",
                    0.72
                );

                // Limite aproximado de 450 KB
                if (resultado.length > 450 * 1024) {
                    reject(
                        new Error(
                            "A imagem ficou muito grande após a compressão. Escolha uma imagem menor."
                        )
                    );
                    return;
                }

                resolve(resultado);

            };

            imagem.onerror = function() {
                reject(new Error("Não foi possível processar a imagem."));
            };

            imagem.src = evento.target.result;

        };

        leitor.onerror = function() {
            reject(new Error("Não foi possível ler o arquivo."));
        };

        leitor.readAsDataURL(arquivo);

    });

}

/* =========================================
   SELECIONAR IMAGEM
========================================= */

campoImagem.addEventListener("change", async function() {

    const arquivo = campoImagem.files[0];

    if (!arquivo) return;

    const tiposPermitidos = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!tiposPermitidos.includes(arquivo.type)) {

        alert("Selecione uma imagem JPG, PNG ou WEBP.");

        campoImagem.value = "";
        return;

    }

    if (arquivo.size > 8 * 1024 * 1024) {

        alert("A imagem deve ter no máximo 8 MB.");

        campoImagem.value = "";
        return;

    }

    try {

        campoImagem.disabled = true;

        imagemAtual = await comprimirImagem(arquivo);

        imagemRemovida = false;

        mostrarPreview(imagemAtual);

    } catch (erro) {

        alert(erro.message);

        campoImagem.value = "";

    } finally {

        campoImagem.disabled = false;

    }

});

/* =========================================
   REMOVER IMAGEM
========================================= */

botaoRemoverImagem.addEventListener("click", function() {

    imagemAtual = null;
    imagemRemovida = true;

    campoImagem.value = "";

    mostrarPreview(null);

});

/* =========================================
   PREPARAR FORMULÁRIO
========================================= */

campoData.value = dataAtual();

if (idEdicao !== null) {

    const aviso = obterAvisos().find(
        a => String(a.id) === String(idEdicao)
    );

    if (!aviso) {

        alert("Aviso não encontrado.");
        window.location.href = "painel.html";

    } else {

        document.getElementById("titulo-pagina").textContent =
            "Editar aviso";

        campoTitulo.value = aviso.titulo;
        campoDescricao.value = aviso.descricao;
        campoCategoria.value = aviso.categoria;
        campoData.value = aviso.data;
        campoAutor.value = aviso.autor;

        // Recuperar imagem anterior
        imagemAtual = aviso.imagem || null;

        mostrarPreview(imagemAtual);

    }

}

/* =========================================
   SALVAR / PUBLICAR AVISO
========================================= */

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const avisos = obterAvisos();

    const avisoAnterior = idEdicao !== null
        ? avisos.find(a => String(a.id) === String(idEdicao))
        : null;

    if (idEdicao !== null && !avisoAnterior) {

        alert("Não foi possível encontrar o aviso.");
        return;

    }

    // Preservar imagem antiga se nenhuma nova foi selecionada
    let imagemFinal = null;

    if (!imagemRemovida && imagemAtual) {

        imagemFinal = imagemAtual;

    } else if (!imagemRemovida && avisoAnterior) {

        imagemFinal = avisoAnterior.imagem || null;

    }

    const novoAviso = {

        id: idEdicao !== null
            ? avisoAnterior.id
            : Date.now(),

        titulo: campoTitulo.value.trim(),
        descricao: campoDescricao.value.trim(),
        categoria: campoCategoria.value,
        data: campoData.value,
        autor: campoAutor.value.trim(),

        imagem: imagemFinal

    };

    let atualizados;

    if (idEdicao !== null) {

        atualizados = avisos.map(aviso =>
            String(aviso.id) === String(idEdicao)
                ? novoAviso
                : aviso
        );

    } else {

        atualizados = [novoAviso, ...avisos];

    }

    // Salvar no navegador
    try {

        localStorage.setItem(
            "avisos",
            JSON.stringify(atualizados)
        );

    } catch (erro) {

        console.error("Erro ao salvar publicação:", erro);

        alert(
            "Não foi possível salvar o aviso. O armazenamento do navegador pode estar cheio. Tente utilizar uma imagem menor."
        );

        return;

    }

    alert(
        idEdicao !== null
            ? "Aviso atualizado com sucesso!"
            : "Aviso publicado com sucesso!"
    );

    window.location.href = "painel.html";

});
