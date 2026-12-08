
const USUARIO_DEMO = "admin";
const SENHA_DEMO = "escola123";

// VERIFICAR SE EXISTE UMA SESSÃO

function verificarLogin() {
    const sessao = localStorage.getItem("portalSessao");

    if (!sessao) {
        window.location.href = "login.html";
        return false;
    }

    return true;
}

// REALIZAR LOGIN

function realizarLogin(usuario, senha) {

    if (
        usuario === USUARIO_DEMO &&
        senha === SENHA_DEMO
    ) {
        localStorage.setItem(
            "portalSessao",
            JSON.stringify({
                usuario: usuario,
                nome: "Administrador",
                logado: true
            })
        );

        window.location.href = "painel.html";

        return true;
    }

    return false;
}

// ENCERRAR SESSÃO

function sair() {
    localStorage.removeItem("portalSessao");
    window.location.href = "login.html";
}

// OBTER USUÁRIO

function obterUsuario() {
    const sessao = localStorage.getItem("portalSessao");

    return sessao ? JSON.parse(sessao) : null;
}
