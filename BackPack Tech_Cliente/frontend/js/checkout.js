
// ===== DADOS DO CARRINHO =====

function obterCarrinho() {
    return JSON.parse(localStorage.getItem("carrinho")) || [];
}

// ===== FORMATAR PREÇO =====

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ===== CARREGAR RESUMO DO PEDIDO =====

function carregarResumo() {

    const carrinho = obterCarrinho();

    const checkoutVazio = document.getElementById("checkout-vazio");
    const checkoutConteudo = document.getElementById("checkout-conteudo");
    const listaProdutos = document.getElementById("checkout-produtos");

    if (carrinho.length === 0) {
        checkoutVazio.hidden = false;
        checkoutConteudo.hidden = true;
        return;
    }

    checkoutVazio.hidden = true;
    checkoutConteudo.hidden = false;

    let total = 0;

    listaProdutos.innerHTML = "";

    carrinho.forEach(produto => {

        const subtotal = produto.preco * produto.quantidade;
        total += subtotal;

        listaProdutos.innerHTML += `
            <div class="checkout-item">

                <img src="${produto.imagem}" alt="${produto.nome}">

                <div class="checkout-item-info">
                    <strong>${produto.nome}</strong>
                    <small>Quantidade: ${produto.quantidade}</small>
                </div>

                <span class="checkout-item-preco">
                    ${formatarPreco(subtotal)}
                </span>

            </div>
        `;
    });

    document.getElementById("checkout-total").textContent =
        formatarPreco(total);
}

// ===== FINALIZAR PEDIDO (SIMULAÇÃO) =====

document.getElementById("form-checkout")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const carrinho = obterCarrinho();

        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const cpf = document.getElementById("cpf").value.trim();
        const telefone = document.getElementById("telefone").value.trim();

        const pagamento = document.querySelector(
            'input[name="pagamento"]:checked'
        );

        if (!nome || !email || !cpf || !telefone || !pagamento) {
            alert("Preencha todos os campos!");
            return;
        }

        
// Recuperar dados do cliente
const cliente = {
    nome: nome,
    email: email,
    cpf: cpf,
    telefone: telefone
};

// Salvar dados do cliente
localStorage.setItem("usuarioLogado", JSON.stringify(cliente));

// Calcular total
const total = carrinho.reduce((soma, produto) => {
    return soma + produto.preco * produto.quantidade;
}, 0);

// Criar pedido
const pedido = {
    id: Date.now(),
    data: new Date().toLocaleDateString("pt-BR"),
    produtos: carrinho,
    total: total,
    pagamento: pagamento.value,
    status: "Aguardando pagamento (simulação)"
};

// Recuperar histórico anterior
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

// Salvar novo pedido
pedidos.push(pedido);

localStorage.setItem("pedidos", JSON.stringify(pedidos));

// Limpar carrinho
localStorage.removeItem("carrinho");

alert("Pedido registrado com sucesso!");

// Abrir Minha conta
window.location.href = "minha-conta.html";


    });

// Inicializar página
carregarResumo();