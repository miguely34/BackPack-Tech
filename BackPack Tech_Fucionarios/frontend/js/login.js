
const formulario = document.getElementById("loginForm");
const senha = document.getElementById("senha");
const togglePassword = document.getElementById("togglePassword");
const mensagem = document.getElementById("mensagem");

// Mostrar ou esconder senha
togglePassword.addEventListener("click", function () {

    if (senha.type === "password") {
        senha.type = "text";
        togglePassword.textContent = "Ocultar";
    } else {
        senha.type = "password";
        togglePassword.textContent = "Mostrar";
    }

});

// Verificar preenchimento do formulário
formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senhaDigitada = senha.value;

    if (!email || !senhaDigitada) {
        mensagem.textContent = "Preencha todos os campos.";
        return;
    }

    mensagem.textContent = "Formulário preenchido. A autenticação será conectada ao backend.";

});
