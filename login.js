const formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const mensagemErro = document.getElementById("mensagemErro");

    // Credenciais fictícias para demonstração
    const emailCorreto = "admin@portal.com";
    const senhaCorreta = "123456";

    if (email === emailCorreto && senha === senhaCorreta) {
        localStorage.setItem("usuarioLogado", "true");

        window.location.href = "painel.html";
    } else {
        mensagemErro.textContent = "E-mail ou senha incorretos.";
    }
});