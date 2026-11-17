
const formulario = document.getElementById("formLogin");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    console.log("E-mail informado:", email);
    console.log("Senha preenchida:", senha);

    alert("Interface de login funcionando! A autenticação será implementada posteriormente.");

});