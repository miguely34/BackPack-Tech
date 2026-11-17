
const listaCategorias = document.getElementById("listaCategorias");
const modal = document.getElementById("modalCategoria");
const formulario = document.getElementById("formCategoria");
const pesquisa = document.getElementById("pesquisa");
const tituloModal = document.getElementById("tituloModal");
const contador = document.getElementById("contadorCategorias");

// Categorias temporárias para teste
let categorias = [
    {
        id: 1,
        nome: "Sistemas operacionais",
        descricao: "Licenças de sistemas operacionais."
    },
    {
        id: 2,
        nome: "Antivírus",
        descricao: "Softwares de proteção digital."
    },
    {
        id: 3,
        nome: "Pacotes de escritório",
        descricao: "Programas para produtividade e escritório."
    }
];

let idEdicao = null;

// Exibir categorias
function renderizarCategorias(filtro = "") {

    listaCategorias.innerHTML = "";

    const encontradas = categorias.filter(categoria =>
        categoria.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    encontradas.forEach(categoria => {

        const linha = document.createElement("tr");

        const colunaId = document.createElement("td");
        colunaId.textContent = categoria.id;

        const colunaNome = document.createElement("td");
        colunaNome.textContent = categoria.nome;

        const colunaDescricao = document.createElement("td");
        colunaDescricao.textContent = categoria.descricao || "-";

        const colunaAcoes = document.createElement("td");

        const botaoEditar = document.createElement("button");
        botaoEditar.className = "btn-edit";
        botaoEditar.textContent = "Editar";
        botaoEditar.dataset.action = "editar";
        botaoEditar.dataset.id = categoria.id;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "btn-delete";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.dataset.action = "excluir";
        botaoExcluir.dataset.id = categoria.id;

        colunaAcoes.append(botaoEditar, botaoExcluir);

        linha.append(
            colunaId,
            colunaNome,
            colunaDescricao,
            colunaAcoes
        );

        listaCategorias.appendChild(linha);
    });

    contador.textContent =
        `${encontradas.length} categoria(s) encontrada(s).`;
}

// Abrir cadastro
document.getElementById("btnNovaCategoria").addEventListener("click", () => {

    idEdicao = null;
    formulario.reset();

    tituloModal.textContent = "Nova categoria";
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
    const descricao = document.getElementById("descricao").value.trim();

    if (!nome) {
        alert("Informe o nome da categoria.");
        return;
    }

    const nomeDuplicado = categorias.some(categoria =>
        categoria.nome.toLowerCase() === nome.toLowerCase() &&
        categoria.id !== idEdicao
    );

    if (nomeDuplicado) {
        alert("Já existe uma categoria com esse nome.");
        return;
    }

    if (idEdicao !== null) {

        categorias = categorias.map(categoria =>
            categoria.id === idEdicao
                ? { ...categoria, nome, descricao }
                : categoria
        );

        alert("Categoria atualizada com sucesso!");

    } else {

        categorias.push({
            id: categorias.length
                ? Math.max(...categorias.map(c => c.id)) + 1
                : 1,
            nome,
            descricao
        });

        alert("Categoria cadastrada com sucesso!");
    }

    fecharModal();
    renderizarCategorias(pesquisa.value);

});

// Editar e excluir
listaCategorias.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.action;

    const categoria = categorias.find(item => item.id === id);

    if (!categoria) return;

    if (acao === "editar") {

        idEdicao = id;

        document.getElementById("nome").value = categoria.nome;
        document.getElementById("descricao").value = categoria.descricao;

        tituloModal.textContent = "Editar categoria";
        modal.style.display = "flex";
    }

    if (acao === "excluir") {

        const confirmar = confirm(
            `Deseja realmente excluir a categoria "${categoria.nome}"?`
        );

        if (confirmar) {

            categorias = categorias.filter(item => item.id !== id);

            renderizarCategorias(pesquisa.value);

            alert("Categoria excluída com sucesso!");
        }
    }

});

// Pesquisa
pesquisa.addEventListener("input", function() {
    renderizarCategorias(this.value);
});

// Inicializar
renderizarCategorias();