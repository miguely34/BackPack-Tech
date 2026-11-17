
// ===== DADOS DO CLIENTE =====

function obterCliente() {
    return JSON.parse(localStorage.getItem("usuarioLogado")) || {
        nome: "",
        email: "",
        cpf: "",
        telefone: ""
    };
}

// ===== CARREGAR PERFIL =====

function carregarPerfil() {

    const cliente = obterCliente();

    document.getElementById("nome").value = cliente.nome;
    document.getElementById("email").value = cliente.email;
    document.getElementById("cpf").value = cliente.cpf;
    document.getElementById("telefone").value = cliente.telefone;

    document.getElementById("nome-menu").textContent =
        cliente.nome || "Cliente";

    document.getElementById("email-menu").textContent =
        cliente.email || "Minha conta BackPack Tech";

    document.querySelector(".avatar-cliente").textContent =
        cliente.nome ? cliente.nome.charAt(0).toUpperCase() : "C";
}

// ===== SALVAR PERFIL =====

document.getElementById("form-perfil").addEventListener("submit", function(event) {

    event.preventDefault();

    const cliente = {
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        cpf: document.getElementById("cpf").value.trim(),
        telefone: document.getElementById("telefone").value.trim()
    };

    localStorage.setItem("usuarioLogado", JSON.stringify(cliente));

    carregarPerfil();

    document.getElementById("mensagem-perfil").textContent =
        "Dados atualizados com sucesso!";
});

// ===== FORMATAR PREÇO =====

function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ===== HISTÓRICO DE COMPRAS =====

function carregarPedidos() {

    const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
    const lista = document.getElementById("lista-pedidos");

    lista.innerHTML = "";

    if (pedidos.length === 0) {
        lista.innerHTML = `
            <div class="lista-vazia">
                <h3>Nenhuma compra realizada</h3>
                <p>Quando você realizar um pedido, ele aparecerá aqui.</p>
            </div>
        `;
        return;
    }

    pedidos.forEach(pedido => {

        const produtos = pedido.produtos.map(produto =>
            `${produto.nome} (${produto.quantidade}x)`
        ).join(", ");

        lista.innerHTML += `
            <div class="pedido-card">

                <h3>Pedido #${pedido.id}</h3>

                <div class="pedido-informacao">
                    <span>Data: ${pedido.data}</span>
                    <span class="status-pedido">${pedido.status}</span>
                </div>

                <div class="pedido-informacao">
                    <span>${produtos}</span>
                    <strong class="pedido-total">
                        ${formatarPreco(pedido.total)}
                    </strong>
                </div>

                <div class="pedido-informacao">
                    <span>Pagamento: ${pedido.pagamento.toUpperCase()}</span>
                </div>

            </div>
        `;
    });
}

// ===== MINHAS LICENÇAS =====

function carregarLicencas() {

    const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
    const lista = document.getElementById("lista-licencas");

    lista.innerHTML = "";

    let licencas = [];

    pedidos.forEach(pedido => {

        pedido.produtos.forEach(produto => {

            licencas.push({
                nome: produto.nome,
                pedido: pedido.id,
                status: produto.codigoLicenca
                    ? "Licença disponível"
                    : "Aguardando disponibilização",
                codigo: produto.codigoLicenca || null
            });

        });

    });

    if (licencas.length === 0) {
        lista.innerHTML = `
            <div class="lista-vazia">
                <h3>Nenhuma licença disponível</h3>
                <p>As licenças dos seus softwares adquiridos aparecerão aqui.</p>
            </div>
        `;
        return;
    }

    licencas.forEach(licenca => {

        lista.innerHTML += `
            <div class="licenca-card">

                <h3>${licenca.nome}</h3>

                <p>Pedido: #${licenca.pedido}</p>

                <span class="status-licenca">
                    ${licenca.status}
                </span>

                ${licenca.codigo ? `
                    <p>Código de ativação: ${licenca.codigo}</p>
                ` : ""}

            </div>
        `;
    });
}

// ===== INICIALIZAR =====

carregarPerfil();
carregarPedidos();
carregarLicencas();