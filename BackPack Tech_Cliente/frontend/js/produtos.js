
const produtos = [

    {
        id: 1,
        nome: "Windows 11 Pro",
        categoria: "windows",
        descricao: "Sistema operacional Windows 11 Professional.",
        preco: 89.90,
        imagem: "assets/images/windows11.png"
    },

    {
        id: 2,
        nome: "Kaspersky Standard",
        categoria: "antivirus",
        descricao: "Proteção avançada contra ameaças digitais.",
        preco: 59.90,
        imagem: "assets/images/kaspersky.png"
    },

    {
        id: 3,
        nome: "Microsoft Office 2021",
        categoria: "produtividade",
        descricao: "Pacote completo de ferramentas de escritório.",
        preco: 119.90,
        imagem: "assets/images/office2021.png"
    },

    {
        id: 4,
        nome: "Adobe Photoshop",
        categoria: "design",
        descricao: "Ferramenta profissional para edição de imagens.",
        preco: 79.90,
        imagem: "assets/images/photoshop.png"
    },

    {
        id: 5,
        nome: "AutoCAD",
        categoria: "engenharia",
        descricao: "Software profissional de desenho técnico.",
        preco: 149.90,
        imagem: "assets/images/autocad.png"
    },

    {
        id: 6,
        nome: "WinRAR",
        categoria: "utilitarios",
        descricao: "Ferramenta para compactação de arquivos.",
        preco: 39.90,
        imagem: "assets/images/winrar.png"
    }

];


// ELEMENTOS HTML

const produtosGrid = document.getElementById("produtosGrid");

const pesquisaProduto = document.getElementById("pesquisaProduto");

const filtroCategoria = document.getElementById("filtroCategoria");

const ordenacaoProduto = document.getElementById("ordenacaoProduto");

const quantidadeProdutos = document.getElementById("quantidadeProdutos");

const produtosVazio = document.getElementById("produtosVazio");


// EXIBIR PRODUTOS

function exibirProdutos(lista) {

    produtosGrid.innerHTML = "";

    quantidadeProdutos.textContent =
        `${lista.length} software(s) encontrado(s)`;

    if (lista.length === 0) {

        produtosVazio.style.display = "block";

        return;

    }

    produtosVazio.style.display = "none";


    lista.forEach(produto => {

        const card = document.createElement("div");

        card.classList.add("produto-card");

        card.innerHTML = `

            <div class="produto-imagem">

                <img
                    src="${produto.imagem}"
                    alt="${produto.nome}"
                >

            </div>

            <div class="produto-info">

                <span class="produto-categoria">
                    ${produto.categoria}
                </span>

                <h3>${produto.nome}</h3>

                <p class="produto-descricao">
                    ${produto.descricao}
                </p>

                <p class="produto-preco">
                    R$ ${produto.preco.toFixed(2).replace(".", ",")}
                </p>

               <button
    class="produto-botao"
    onclick="verDetalhes(${produto.id})"
>
    Ver detalhes do produto
</button>

            </div>

        `;

        produtosGrid.appendChild(card);

    });

}


// FILTRAR E ORDENAR

function filtrarProdutos() {

    let lista = [...produtos];

    const texto = pesquisaProduto.value.toLowerCase();

    const categoria = filtroCategoria.value;

    const ordenacao = ordenacaoProduto.value;


    // PESQUISA

    lista = lista.filter(produto =>

        produto.nome.toLowerCase().includes(texto) ||

        produto.descricao.toLowerCase().includes(texto)

    );


    // CATEGORIA

    if (categoria !== "todos") {

        lista = lista.filter(produto =>

            produto.categoria === categoria

        );

    }


    // ORDENAÇÃO

    if (ordenacao === "menor-preco") {

        lista.sort((a, b) => a.preco - b.preco);

    }

    else if (ordenacao === "maior-preco") {

        lista.sort((a, b) => b.preco - a.preco);

    }

    else if (ordenacao === "nome") {

        lista.sort((a, b) => a.nome.localeCompare(b.nome));

    }


    exibirProdutos(lista);

}


// EVENTOS

pesquisaProduto.addEventListener("input", filtrarProdutos);

filtroCategoria.addEventListener("change", filtrarProdutos);

ordenacaoProduto.addEventListener("change", filtrarProdutos);


// CARRINHO (TEMPORÁRIO)

function adicionarCarrinho(id) {

    alert("Produto selecionado! O carrinho será implementado na próxima etapa.");

}


// INICIALIZAÇÃO

exibirProdutos(produtos);


function verDetalhes(id) {

    window.location.href = `produto.html?id=${id}`;

}
