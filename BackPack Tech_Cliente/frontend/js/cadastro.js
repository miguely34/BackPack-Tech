
const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    // VERIFICAR SE AS SENHAS SÃO IGUAIS

    if (senha !== confirmarSenha) {

        alert("As senhas não são iguais!");

        return;

    }

    // TESTE DO CADASTRO

    console.log("Nome:", nome);
    console.log("E-mail:", email);
    console.log("Telefone:", telefone);

    alert("Cadastro validado! A integração com o banco será implementada posteriormente.");

});