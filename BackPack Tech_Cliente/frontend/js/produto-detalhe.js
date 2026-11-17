
const produtos = [

    {
        id: 1,
        nome: "Windows 11 Pro",
        categoria: "windows",
        descricao: "Sistema operacional Windows 11 Professional.",
        descricaoCompleta: "O Windows 11 Pro oferece recursos de produtividade, segurança e gerenciamento para computadores. Consulte os requisitos de sistema e as condições da licença antes da compra.",
        preco: 89.90,
        imagem: "assets/images/windows11.png"
    },

    {
        id: 2,
        nome: "Kaspersky Standard",
        categoria: "antivirus",
        descricao: "Proteção avançada contra ameaças digitais.",
        descricaoCompleta: "O Kaspersky Standard oferece recursos de proteção para ajudar a manter seus dispositivos seguros contra ameaças digitais. A cobertura e a duração dependem da licença adquirida.",
        preco: 59.90,
        imagem: "assets/images/kaspersky.png"
    },

    {
        id: 3,
        nome: "Microsoft Office 2021",
        categoria: "produtividade",
        descricao: "Pacote completo de ferramentas de escritório.",
        descricaoCompleta: "O Microsoft Office oferece ferramentas para criação de documentos, planilhas e apresentações. Consulte a versão e as condições de ativação da licença.",
        preco: 119.90,
        imagem: "assets/images/office2021.png"
    },

    {
        id: 4,
        nome: "Adobe Photoshop",
        categoria: "design",
        descricao: "Ferramenta profissional para edição de imagens.",
        descricaoCompleta: "O Adobe Photoshop permite edição, tratamento e composição de imagens. Consulte o tipo de assinatura ou licença disponível e sua validade.",
        preco: 79.90,
        imagem: "assets/images/photoshop.png"
    },

    {
        id: 5,
        nome: "AutoCAD",
        categoria: "engenharia",
        descricao: "Software profissional de desenho técnico.",
        descricaoCompleta: "O AutoCAD é uma ferramenta utilizada para desenho técnico e elaboração de projetos. Consulte os requisitos, a versão e o tipo de licença antes da aquisição.",
        preco: 149.90,
        imagem: "assets/images/autocad.png"
    },

    {
        id: 6,
        nome: "WinRAR",
        categoria: "utilitarios",
        descricao: "Ferramenta para compactação de arquivos.",
        descricaoCompleta: "O WinRAR permite compactar, descompactar e organizar arquivos. Consulte as condições da licença para uso comercial ou pessoal.",
        preco: 39.90,
        imagem: "assets/images/winrar.png"
    }

];


// RECUPERAR O ID DO PRODUTO PELA URL

const parametros = new URLSearchParams(window.location.search);

const idProduto = Number(parametros.get("id"));


// ENCONTRAR O PRODUTO

const produto = produtos.find(item => item.id === idProduto);


// ELEMENTOS HTML

const nomeProduto = document.getElementById("nomeProduto");

const categoriaProduto = document.getElementById("categoriaProduto");

const descricaoProduto = document.getElementById("descricaoProduto");

const descricaoCompleta = document.getElementById("descricaoCompleta");

const precoProduto = document.getElementById("precoProduto");

const imagemProduto = document.getElementById("imagemProduto");

const breadcrumbProduto = document.getElementById("breadcrumbProduto");

const quantidadeProduto = document.getElementById("quantidadeProduto");


// FORMATAR PREÇO

function formatarPreco(preco) {

    return preco.toLocaleString("pt-BR", {

        style: "currency",

        currency: "BRL"

    });

}


// EXIBIR DETALHES

if (produto) {

    document.title = produto.nome + " | BackPack Tech";

    nomeProduto.textContent = produto.nome;

    categoriaProduto.textContent = produto.categoria;

    descricaoProduto.textContent = produto.descricao;

    descricaoCompleta.textContent = produto.descricaoCompleta;

    precoProduto.textContent = formatarPreco(produto.preco);

    imagemProduto.src = produto.imagem;

    imagemProduto.alt = produto.nome;

    breadcrumbProduto.textContent = produto.nome;

}

else {

    nomeProduto.textContent = "Produto não encontrado";

    descricaoProduto.textContent =
        "Não foi possível encontrar o produto solicitado.";

    document.getElementById("btnAdicionarCarrinho").disabled = true;

}


// CONTROLE DE QUANTIDADE

document.getElementById("diminuirQuantidade")
    .addEventListener("click", function() {

        let quantidade = Number(quantidadeProduto.value);

        if (quantidade > 1) {

            quantidadeProduto.value = quantidade - 1;

        }

    });


document.getElementById("aumentarQuantidade")
    .addEventListener("click", function() {

        let quantidade = Number(quantidadeProduto.value);

        if (quantidade < 10) {

            quantidadeProduto.value = quantidade + 1;

        }

    });


// ADICIONAR AO CARRINHO (TEMPORÁRIO)


function adicionarCarrinho(id) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const produtoSelecionado = produtos.find(p => p.id === Number(id));

    if (!produtoSelecionado) {
        alert("Produto não encontrado!");
        return;
    }

    // Recuperar a quantidade selecionada no input
    const quantidade = Number(quantidadeProduto.value);

    // Verificar se o produto já existe no carrinho
    const produtoExistente = carrinho.find(p => p.id === produtoSelecionado.id);

    if (produtoExistente) {

        produtoExistente.quantidade += quantidade;

    } else {

        carrinho.push({
            id: produtoSelecionado.id,
            nome: produtoSelecionado.nome,
            preco: produtoSelecionado.preco,
            imagem: produtoSelecionado.imagem,
            quantidade: quantidade
        });

    }

    // Salvar carrinho
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Produto adicionado ao carrinho!");

    window.location.href = "carrinho.html";
}
