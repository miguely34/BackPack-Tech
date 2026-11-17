
const listaFornecedores = document.getElementById("listaFornecedores");
const modal = document.getElementById("modalFornecedor");
const formulario = document.getElementById("formFornecedor");
const pesquisa = document.getElementById("pesquisa");
const tituloModal = document.getElementById("tituloModal");
const contador = document.getElementById("contadorFornecedores");

// Dados temporários para testes
let fornecedores = [
    {
        id: 1,
        nome: "Tech Software Ltda",
        cnpj: "12.345.678/0001-90",
        email: "contato@techsoftware.com",
        telefone: "(81) 3333-4444"
    },
    {
        id: 2,
        nome: "Digital Solutions",
        cnpj: "98.765.432/0001-10",
        email: "vendas@digitalsolutions.com",
        telefone: "(81) 99999-8888"
    }
];

let idEdicao = null;

// Renderizar fornecedores
function renderizarFornecedores(filtro = "") {

    listaFornecedores.innerHTML = "";

    const encontrados = fornecedores.filter(fornecedor =>
        fornecedor.nome.toLowerCase().includes(filtro.toLowerCase()) ||
        fornecedor.email.toLowerCase().includes(filtro.toLowerCase()) ||
        fornecedor.cnpj.includes(filtro)
    );

    encontrados.forEach(fornecedor => {

        const linha = document.createElement("tr");

        const valores = [
            fornecedor.id,
            fornecedor.nome,
            fornecedor.cnpj || "-",
            fornecedor.email,
            fornecedor.telefone || "-"
        ];

        valores.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const colunaAcoes = document.createElement("td");

        const botaoEditar = document.createElement("button");
        botaoEditar.className = "btn-edit";
        botaoEditar.textContent = "Editar";
        botaoEditar.dataset.action = "editar";
        botaoEditar.dataset.id = fornecedor.id;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "btn-delete";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.dataset.action = "excluir";
        botaoExcluir.dataset.id = fornecedor.id;

        colunaAcoes.append(botaoEditar, botaoExcluir);
        linha.appendChild(colunaAcoes);

        listaFornecedores.appendChild(linha);
    });

    contador.textContent =
        `${encontrados.length} fornecedor(es) encontrado(s).`;
}

// Abrir cadastro
document.getElementById("btnNovoFornecedor")
    .addEventListener("click", () => {

        idEdicao = null;
        formulario.reset();

        tituloModal.textContent = "Novo fornecedor";
        modal.style.display = "flex";
    });

// Fechar modal
function fecharModal() {
    modal.style.display = "none";
    formulario.reset();
    idEdicao = null;
}

document.getElementById("fecharModal")
    .addEventListener("click", fecharModal);

document.getElementById("cancelar")
    .addEventListener("click", fecharModal);

// Cadastrar ou editar
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const cnpj = document.getElementById("cnpj").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    if (!nome || !email) {
        alert("Preencha o nome e o e-mail do fornecedor.");
        return;
    }

    if (cnpj) {
        const cnpjDuplicado = fornecedores.some(fornecedor =>
            fornecedor.cnpj === cnpj &&
            fornecedor.id !== idEdicao
        );

        if (cnpjDuplicado) {
            alert("Já existe um fornecedor com esse CNPJ.");
            return;
        }
    }

    const dadosFornecedor = {
        nome,
        cnpj,
        email,
        telefone
    };

    if (idEdicao !== null) {

        fornecedores = fornecedores.map(fornecedor =>
            fornecedor.id === idEdicao
                ? { ...fornecedor, ...dadosFornecedor }
                : fornecedor
        );

        alert("Fornecedor atualizado com sucesso!");

    } else {

        fornecedores.push({
            id: fornecedores.length
                ? Math.max(...fornecedores.map(f => f.id)) + 1
                : 1,
            ...dadosFornecedor
        });

        alert("Fornecedor cadastrado com sucesso!");
    }

    fecharModal();
    renderizarFornecedores(pesquisa.value);

});

// Editar e excluir
listaFornecedores.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.action;

    const fornecedor = fornecedores.find(item => item.id === id);

    if (!fornecedor) return;

    if (acao === "editar") {

        idEdicao = id;

        document.getElementById("nome").value = fornecedor.nome;
        document.getElementById("cnpj").value = fornecedor.cnpj;
        document.getElementById("email").value = fornecedor.email;
        document.getElementById("telefone").value = fornecedor.telefone;

        tituloModal.textContent = "Editar fornecedor";
        modal.style.display = "flex";
    }

    if (acao === "excluir") {

        const confirmar = confirm(
            `Deseja realmente excluir o fornecedor "${fornecedor.nome}"?`
        );

        if (confirmar) {

            fornecedores = fornecedores.filter(item => item.id !== id);

            renderizarFornecedores(pesquisa.value);

            alert("Fornecedor excluído com sucesso!");
        }
    }

});

// Pesquisa
pesquisa.addEventListener("input", function() {
    renderizarFornecedores(this.value);
});

// Inicializar
renderizarFornecedores();
