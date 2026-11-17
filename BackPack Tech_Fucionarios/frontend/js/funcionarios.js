const listaFuncionarios = document.getElementById("listaFuncionarios");
const modal = document.getElementById("modalFuncionario");
const formulario = document.getElementById("formFuncionario");
const pesquisa = document.getElementById("pesquisa");
const filtroStatus = document.getElementById("filtroStatus");
const tituloModal = document.getElementById("tituloModal");
const contador = document.getElementById("contadorFuncionarios");

// DADOS TEMPORÁRIOS DOS FUNCIONÁRIOS
let funcionarios = [
    {
        id: 1,
        nome: "Marcos Almeida",
        cargo: "Administrador",
        email: "marcos@backpacktech.com",
        telefone: "(11) 98888-0001",
        status: "Ativo"
    },
    {
        id: 2,
        nome: "Juliana Pereira",
        cargo: "Atendente",
        email: "juliana@backpacktech.com",
        telefone: "(11) 98888-0002",
        status: "Ativo"
    },
    {
        id: 3,
        nome: "Carlos Mendes",
        cargo: "Entregador",
        email: "carlos@backpacktech.com",
        telefone: "(11) 98888-0003",
        status: "Ativo"
    },
    {
        id: 4,
        nome: "Fernanda Rocha",
        cargo: "Entregador",
        email: "fernanda@backpacktech.com",
        telefone: "(11) 98888-0004",
        status: "Ativo"
    },
    {
        id: 5,
        nome: "Rafael Souza",
        cargo: "Entregador",
        email: "rafael@backpacktech.com",
        telefone: "(11) 98888-0005",
        status: "Inativo"
    }
];

let idEdicao = null;

// Atualizar indicadores
function atualizarIndicadores() {
    document.getElementById("totalFuncionarios").textContent =
        funcionarios.length;

    document.getElementById("totalAtivos").textContent =
        funcionarios.filter(f => f.status === "Ativo").length;

    document.getElementById("totalInativos").textContent =
        funcionarios.filter(f => f.status === "Inativo").length;

    document.getElementById("totalEntregadores").textContent =
        funcionarios.filter(f =>
            f.cargo === "Entregador" && f.status === "Ativo"
        ).length;
}

// Mostrar funcionários na tabela
function mostrarFuncionarios() {

    listaFuncionarios.innerHTML = "";

    atualizarIndicadores();

    const termo = pesquisa.value.toLowerCase().trim();
    const filtro = filtroStatus.value;

    const encontrados = funcionarios.filter(function(funcionario) {

        const combinaPesquisa =
            funcionario.nome.toLowerCase().includes(termo) ||
            funcionario.email.toLowerCase().includes(termo) ||
            funcionario.cargo.toLowerCase().includes(termo);

        const combinaStatus =
            filtro === "" || funcionario.status === filtro;

        return combinaPesquisa && combinaStatus;
    });

    contador.textContent =
        encontrados.length + " funcionário(s) encontrado(s).";

    if (encontrados.length === 0) {
        const linhaVazia = document.createElement("tr");
        const colunaVazia = document.createElement("td");

        colunaVazia.colSpan = 7;
        colunaVazia.style.textAlign = "center";
        colunaVazia.style.color = "#aaa";
        colunaVazia.textContent = "Nenhum funcionário encontrado.";

        linhaVazia.appendChild(colunaVazia);
        listaFuncionarios.appendChild(linhaVazia);
        return;
    }

    encontrados.forEach(function(funcionario) {

        const linha = document.createElement("tr");

        const valores = [
            funcionario.id,
            funcionario.nome,
            funcionario.cargo,
            funcionario.email,
            funcionario.telefone || "-"
        ];

        valores.forEach(function(valor) {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        // Coluna do status (etiqueta colorida)
        const colunaStatus = document.createElement("td");
        const etiqueta = document.createElement("span");

        etiqueta.className =
            "status " + (funcionario.status === "Ativo" ? "ativo" : "inativo");
        etiqueta.textContent = funcionario.status;

        colunaStatus.appendChild(etiqueta);
        linha.appendChild(colunaStatus);

        // Coluna das ações
        const colunaAcoes = document.createElement("td");

        const botaoEditar = document.createElement("button");
        botaoEditar.className = "btn-edit";
        botaoEditar.textContent = "Editar";
        botaoEditar.dataset.action = "editar";
        botaoEditar.dataset.id = funcionario.id;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "btn-delete";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.dataset.action = "excluir";
        botaoExcluir.dataset.id = funcionario.id;

        colunaAcoes.append(botaoEditar, botaoExcluir);
        linha.appendChild(colunaAcoes);

        listaFuncionarios.appendChild(linha);
    });
}

// Abrir cadastro
document.getElementById("btnNovoFuncionario")
    .addEventListener("click", function() {

        idEdicao = null;
        formulario.reset();

        tituloModal.textContent = "Novo funcionário";
        modal.style.display = "flex";
    });

// Fechar janela
function fecharModal() {
    modal.style.display = "none";
    formulario.reset();
    idEdicao = null;
}

document.getElementById("fecharModal")
    .addEventListener("click", fecharModal);

document.getElementById("cancelar")
    .addEventListener("click", fecharModal);

// Fechar clicando fora da janela
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        fecharModal();
    }
});

// Cadastrar ou editar
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const cargo = document.getElementById("cargo").value;
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const status = document.getElementById("status").value;

    if (!nome || !cargo || !email) {
        alert("Preencha o nome, o cargo e o e-mail do funcionário.");
        return;
    }

    const emailDuplicado = funcionarios.some(function(funcionario) {
        return funcionario.email.toLowerCase() === email.toLowerCase() &&
            funcionario.id !== idEdicao;
    });

    if (emailDuplicado) {
        alert("Já existe um funcionário com esse e-mail.");
        return;
    }

    const dadosFuncionario = { nome, cargo, email, telefone, status };

    if (idEdicao !== null) {

        funcionarios = funcionarios.map(function(funcionario) {
            return funcionario.id === idEdicao
                ? { ...funcionario, ...dadosFuncionario }
                : funcionario;
        });

        alert("Funcionário atualizado com sucesso!");

    } else {

        funcionarios.push({
            id: funcionarios.length
                ? Math.max(...funcionarios.map(f => f.id)) + 1
                : 1,
            ...dadosFuncionario
        });

        alert("Funcionário cadastrado com sucesso!");
    }

    fecharModal();
    mostrarFuncionarios();
});

// Editar e excluir
listaFuncionarios.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.action;

    const funcionario = funcionarios.find(item => item.id === id);

    if (!funcionario) return;

    if (acao === "editar") {

        idEdicao = id;

        document.getElementById("nome").value = funcionario.nome;
        document.getElementById("cargo").value = funcionario.cargo;
        document.getElementById("email").value = funcionario.email;
        document.getElementById("telefone").value = funcionario.telefone;
        document.getElementById("status").value = funcionario.status;

        tituloModal.textContent = "Editar funcionário";
        modal.style.display = "flex";
    }

    if (acao === "excluir") {

        const confirmar = confirm(
            'Deseja realmente excluir o funcionário "' + funcionario.nome + '"?'
        );

        if (confirmar) {

            funcionarios = funcionarios.filter(item => item.id !== id);

            mostrarFuncionarios();

            alert("Funcionário excluído com sucesso!");
        }
    }
});

// Pesquisa e filtro
pesquisa.addEventListener("input", mostrarFuncionarios);
filtroStatus.addEventListener("change", mostrarFuncionarios);

// Inicialização
mostrarFuncionarios();