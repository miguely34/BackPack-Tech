
const listaEstoque = document.getElementById("listaEstoque");
const modal = document.getElementById("modalEstoque");
const formulario = document.getElementById("formEstoque");
const pesquisa = document.getElementById("pesquisa");
const filtroStatus = document.getElementById("filtroStatus");

let produtoSelecionado = null;

// Dados temporários para testes
let estoque = [
    {
        id: 1,
        nome: "Windows 11 Pro",
        quantidade: 20,
        minimo: 5
    },
    {
        id: 2,
        nome: "Antivírus Premium",
        quantidade: 3,
        minimo: 5
    },
    {
        id: 3,
        nome: "Microsoft Office",
        quantidade: 0,
        minimo: 5
    }
];

// Identificar situação do estoque
function obterStatus(produto) {

    if (produto.quantidade === 0) {
        return {
            nome: "Esgotado",
            classe: "esgotado",
            filtro: "esgotado"
        };
    }

    if (produto.quantidade <= produto.minimo) {
        return {
            nome: "Estoque baixo",
            classe: "baixo",
            filtro: "baixo"
        };
    }

    return {
        nome: "Disponível",
        classe: "disponivel",
        filtro: "disponivel"
    };
}

// Atualizar indicadores
function atualizarIndicadores() {

    document.getElementById("totalProdutos").textContent =
        estoque.length;

    document.getElementById("totalDisponivel").textContent =
        estoque.reduce((total, produto) => total + produto.quantidade, 0);

    document.getElementById("totalBaixo").textContent =
        estoque.filter(produto =>
            obterStatus(produto).filtro === "baixo"
        ).length;

    document.getElementById("totalEsgotado").textContent =
        estoque.filter(produto =>
            obterStatus(produto).filtro === "esgotado"
        ).length;
}

// Renderizar tabela
function renderizarEstoque() {

    listaEstoque.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();
    const filtro = filtroStatus.value;

    const encontrados = estoque.filter(produto => {

        const combinaNome = produto.nome.toLowerCase().includes(termo);
        const status = obterStatus(produto).filtro;

        return combinaNome && (filtro === "todos" || filtro === status);
    });

    encontrados.forEach(produto => {

        const status = obterStatus(produto);
        const linha = document.createElement("tr");

        const valores = [
            produto.id,
            produto.nome,
            produto.quantidade,
            produto.minimo
        ];

        valores.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const colunaStatus = document.createElement("td");
        const etiqueta = document.createElement("span");

        etiqueta.className = `status ${status.classe}`;
        etiqueta.textContent = status.nome;

        colunaStatus.appendChild(etiqueta);
        linha.appendChild(colunaStatus);

        const colunaAcoes = document.createElement("td");
        const botaoEditar = document.createElement("button");

        botaoEditar.className = "btn-edit";
        botaoEditar.textContent = "Atualizar";
        botaoEditar.dataset.id = produto.id;

        colunaAcoes.appendChild(botaoEditar);
        linha.appendChild(colunaAcoes);

        listaEstoque.appendChild(linha);
    });

    document.getElementById("contadorEstoque").textContent =
        `${encontrados.length} produto(s) encontrado(s).`;

    atualizarIndicadores();
}

// Abrir modal
listaEstoque.addEventListener("click", function(event) {

    const botao = event.target.closest(".btn-edit");

    if (!botao) return;

    produtoSelecionado = Number(botao.dataset.id);

    const produto = estoque.find(item =>
        item.id === produtoSelecionado
    );

    if (!produto) return;

    document.getElementById("nomeProduto").textContent =
        produto.nome;

    document.getElementById("quantidade").value =
        produto.quantidade;

    document.getElementById("minimo").value =
        produto.minimo;

    modal.style.display = "flex";
});

// Fechar modal
function fecharModal() {
    modal.style.display = "none";
    formulario.reset();
    produtoSelecionado = null;
}

document.getElementById("fecharModal")
    .addEventListener("click", fecharModal);

document.getElementById("cancelar")
    .addEventListener("click", fecharModal);

// Salvar atualização
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const quantidade = Number(
        document.getElementById("quantidade").value
    );

    const minimo = Number(
        document.getElementById("minimo").value
    );

    if (quantidade < 0 || minimo < 0) {
        alert("Informe valores iguais ou maiores que zero.");
        return;
    }

    estoque = estoque.map(produto =>
        produto.id === produtoSelecionado
            ? { ...produto, quantidade, minimo }
            : produto
    );

    alert("Estoque atualizado com sucesso!");

    fecharModal();
    renderizarEstoque();
});

// Pesquisa e filtro
pesquisa.addEventListener("input", renderizarEstoque);
filtroStatus.addEventListener("change", renderizarEstoque);

// Inicializar
renderizarEstoque();
