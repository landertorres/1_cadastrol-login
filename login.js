document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let mensagem = document.getElementById("mensagem");

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    let usuarioEncontrado = usuarios.find(u => u.email === email && u.senha === senha);

    if (usuarioEncontrado) {
        mensagem.textContent = `Bem-vindo, ${usuarioEncontrado.nome}!`;
        mensagem.style.color = "green";
        localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));
        setTimeout(() => {
            window.location.href = "painel.html";
        }, 1000);
    } else {
        mensagem.textContent = "E-mail ou senha incorretos.";
        mensagem.style.color = "red";
    }
});