
// PROTEGER PAINEL

if (!verificarLogin()) {
    throw new Error("Acesso não autorizado.");
}

// CARREGAR INFORMAÇÕES DO ADMINISTRADOR

const usuario = obterUsuario();

document.getElementById("nome-admin").textContent =
    usuario.nome;

// BOTÃO SAIR

document.getElementById("botao-sair").addEventListener(
    "click",
    function(event) {
        event.preventDefault();
        sair();
    }
);

// FORMATAR DATA

function formatarDataPainel(data) {
    const partes = data.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// CARREGAR TABELA

function carregarPainel() {

    const avisos = obterAvisos();

    const tabela = document.getElementById("tabela-avisos");
    const semAvisos = document.getElementById("sem-avisos");

    tabela.innerHTML = "";

    document.getElementById("total-avisos").textContent =
        avisos.length;

    document.getElementById("total-urgentes").textContent =
        avisos.filter(a => a.categoria === "urgente").length;

    document.getElementById("total-eventos").textContent =
        avisos.filter(a => a.categoria === "evento").length;

    semAvisos.hidden = avisos.length !== 0;

    avisos.sort((a, b) =>
        new Date(b.data) - new Date(a.data)
    );

    avisos.forEach(aviso => {

        const linha = document.createElement("tr");

        const titulo = document.createElement("td");
        titulo.textContent = aviso.titulo;

        const categoria = document.createElement("td");
        categoria.textContent = aviso.categoria;

        const data = document.createElement("td");
        data.textContent = formatarDataPainel(aviso.data);

        const acoes = document.createElement("td");
        acoes.className = "acoes";

        const editar = document.createElement("a");
        editar.textContent = "Editar";
        editar.className = "btn-edit";
        editar.href = `publicar.html?id=${encodeURIComponent(aviso.id)}`;

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-delete";

        excluir.addEventListener("click", function() {

            const confirmar = confirm(
                "Deseja realmente excluir este aviso?"
            );

            if (!confirmar) return;

            const atualizados = obterAvisos().filter(
                a => String(a.id) !== String(aviso.id)
            );

            localStorage.setItem(
                "avisos",
                JSON.stringify(atualizados)
            );

            carregarPainel();

        });

        acoes.appendChild(editar);
        acoes.appendChild(excluir);

        linha.appendChild(titulo);
        linha.appendChild(categoria);
        linha.appendChild(data);
        linha.appendChild(acoes);

        tabela.appendChild(linha);

    });
}

carregarPainel();
