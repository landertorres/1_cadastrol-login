document.getElementById("cadastroForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let confirmaSenha = document.getElementById("confirmaSenha").value.trim();
    let mensagem = document.getElementById("mensagem");

    if (nome.length < 3) {
        mensagem.textContent = "O nome deve ter pelo menos 3 caracteres.";
        mensagem.style.color = "red";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        mensagem.textContent = "Digite um e-mail válido.";
        mensagem.style.color = "red";
        return;
    }

    if (senha.length < 6) {
        mensagem.textContent = "A senha deve ter pelo menos 6 caracteres.";
        mensagem.style.color = "red";
        return;
    }

    if (senha !== confirmaSenha) {
        mensagem.textContent = "As senhas não coincidem.";
        mensagem.style.color = "red";
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.some(u => u.email === email)) {
        mensagem.textContent = "Já existe um cadastro com este e-mail.";
        mensagem.style.color = "red";
        return;
    }

    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensagem.textContent = "Cadastro realizado com sucesso!";
    mensagem.style.color = "green";

    document.getElementById("cadastroForm").reset();
});
