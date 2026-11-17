
const listaProdutos = document.getElementById("listaProdutos");
const modal = document.getElementById("modalProduto");
const formulario = document.getElementById("formProduto");
const pesquisa = document.getElementById("pesquisa");
const tituloModal = document.getElementById("tituloModal");
const contador = document.getElementById("contadorProdutos");

// Dados temporários para testar o sistema
let produtos = [
    {
        id: 1,
        nome: "Windows 11 Pro",
        categoria: "Sistemas operacionais",
        validade: "Vitalícia",
        preco: 89.90,
        estoque: 20
    },
    {
        id: 2,
        nome: "Antivírus Premium",
        categoria: "Antivírus",
        validade: "1 ano",
        preco: 59.90,
        estoque: 15
    },
    {
        id: 3,
        nome: "Microsoft Office",
        categoria: "Pacotes de escritório",
        validade: "Vitalícia",
        preco: 129.90,
        estoque: 0
    }
];

let idEdicao = null;

// Exibir produtos na tabela
function renderizarProdutos(filtro = "") {

    listaProdutos.innerHTML = "";

    const encontrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    encontrados.forEach(produto => {

        const linha = document.createElement("tr");

        const status = produto.estoque > 0
            ? '<span class="status disponivel">Disponível</span>'
            : '<span class="status esgotado">Esgotado</span>';

        linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>${produto.validade}</td>
            <td>R$ ${produto.preco.toFixed(2).replace(".", ",")}</td>
            <td>${produto.estoque}</td>
            <td>${status}</td>
            <td>
                <button class="btn-edit" data-action="editar" data-id="${produto.id}">
                    Editar
                </button>
                <button class="btn-delete" data-action="excluir" data-id="${produto.id}">
                    Excluir
                </button>
            </td>
        `;

        listaProdutos.appendChild(linha);
    });

    contador.textContent =
        `${encontrados.length} produto(s) encontrado(s).`;
}

// Abrir cadastro
document.getElementById("btnNovoProduto").addEventListener("click", () => {

    idEdicao = null;
    formulario.reset();
    tituloModal.textContent = "Novo produto";
    modal.style.display = "flex";

});

// Fechar modal
function fecharModal() {
    modal.style.display = "none";
    formulario.reset();
    idEdicao = null;
}

document.getElementById("fecharModal").addEventListener("click", fecharModal);
document.getElementById("cancelar").addEventListener("click", fecharModal);

// Cadastrar ou editar produto
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value;
    const validade = document.getElementById("validade").value.trim();
    const preco = Number(document.getElementById("preco").value);
    const estoque = Number(document.getElementById("estoque").value);

    if (!nome || !categoria || !validade ||
        !Number.isFinite(preco) || preco <= 0 ||
        !Number.isInteger(estoque) || estoque < 0) {

        alert("Verifique os dados informados.");
        return;
    }

    const dadosProduto = {
        nome,
        categoria,
        validade,
        preco,
        estoque
    };

    if (idEdicao !== null) {

        produtos = produtos.map(produto =>
            produto.id === idEdicao
                ? { ...produto, ...dadosProduto }
                : produto
        );

        alert("Produto atualizado com sucesso!");

    } else {

        produtos.push({
            id: Date.now(),
            ...dadosProduto
        });

        alert("Produto cadastrado com sucesso!");
    }

    fecharModal();
    renderizarProdutos(pesquisa.value);

});

// Editar e excluir
listaProdutos.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.action;

    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    if (acao === "editar") {

        idEdicao = id;

        document.getElementById("nome").value = produto.nome;
        document.getElementById("categoria").value = produto.categoria;
        document.getElementById("validade").value = produto.validade;
        document.getElementById("preco").value = produto.preco;
        document.getElementById("estoque").value = produto.estoque;

        tituloModal.textContent = "Editar produto";
        modal.style.display = "flex";
    }

    if (acao === "excluir") {

        const confirmar = confirm(
            `Deseja realmente excluir o produto "${produto.nome}"?`
        );

        if (confirmar) {

            produtos = produtos.filter(item => item.id !== id);

            renderizarProdutos(pesquisa.value);

            alert("Produto excluído com sucesso!");
        }
    }

});

// Pesquisa de produtos
pesquisa.addEventListener("input", function() {
    renderizarProdutos(this.value);
});

// Inicializar tabela
renderizarProdutos();