// DADOS TEMPORÁRIOS DOS PEDIDOS
let pedidos = [
    {
        codigo: 1001,
        cliente: "João Silva",
        data: "10/11/2026",
        valor: 149.90,
        pagamento: "PIX",
        statusPagamento: "Aprovado",
        status: "Aprovado",
        produtos: "Windows 11 Pro"
    },
    {
        codigo: 1002,
        cliente: "Maria Oliveira",
        data: "11/11/2026",
        valor: 89.90,
        pagamento: "Cartão",
        statusPagamento: "Pendente",
        status: "Aguardando pagamento",
        produtos: "Antivírus Premium"
    },
    {
        codigo: 1003,
        cliente: "Carlos Santos",
        data: "12/11/2026",
        valor: 199.90,
        pagamento: "PIX",
        statusPagamento: "Aprovado",
        status: "Em processamento",
        produtos: "Microsoft Office"
    },
    {
        codigo: 1004,
        cliente: "Ana Costa",
        data: "13/11/2026",
        valor: 59.90,
        pagamento: "Cartão",
        statusPagamento: "Aprovado",
        status: "Concluído",
        produtos: "Antivírus Premium"
    },
    {
        codigo: 1005,
        cliente: "Pedro Lima",
        data: "14/11/2026",
        valor: 129.90,
        pagamento: "PIX",
        statusPagamento: "Cancelado",
        status: "Cancelado",
        produtos: "Windows 11 Pro"
    }
];


// FORMATAR VALOR EM REAIS
function formatarValor(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}


// ATUALIZAR INDICADORES
function atualizarIndicadores() {
    document.getElementById("totalPedidos").textContent =
        pedidos.length;

    document.getElementById("aguardandoPagamento").textContent =
        pedidos.filter(p => p.status === "Aguardando pagamento").length;

    document.getElementById("pagamentosAprovados").textContent =
        pedidos.filter(p => p.statusPagamento === "Aprovado").length;

    document.getElementById("pedidosConcluidos").textContent =
        pedidos.filter(p => p.status === "Concluído").length;
}


// MOSTRAR PEDIDOS
function mostrarPedidos() {
    const lista = document.getElementById("listaPedidos");

    const pesquisa = document.getElementById("pesquisaPedido")
        .value.toLowerCase();

    const filtro = document.getElementById("filtroStatus").value;

    lista.innerHTML = "";

    const pedidosFiltrados = pedidos.filter(pedido => {
        const correspondePesquisa =
            pedido.codigo.toString().includes(pesquisa) ||
            pedido.cliente.toLowerCase().includes(pesquisa);

        const correspondeStatus =
            filtro === "" || pedido.status === filtro;

        return correspondePesquisa && correspondeStatus;
    });

    if (pedidosFiltrados.length === 0) {
        const linhaVazia = document.createElement("tr");
        const colunaVazia = document.createElement("td");

        colunaVazia.colSpan = 7;
        colunaVazia.style.textAlign = "center";
        colunaVazia.style.color = "#aaa";
        colunaVazia.textContent = "Nenhum pedido encontrado.";

        linhaVazia.appendChild(colunaVazia);
        lista.appendChild(linhaVazia);
        return;
    }

    pedidosFiltrados.forEach(pedido => {
        const linha = document.createElement("tr");

        const valores = [
            "#" + pedido.codigo,
            pedido.cliente,
            pedido.data,
            formatarValor(pedido.valor),
            pedido.pagamento,
            pedido.status
        ];

        valores.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const colunaAcoes = document.createElement("td");
        const botao = document.createElement("button");

        botao.textContent = "Detalhes";
        botao.addEventListener("click", function() {
            verDetalhes(pedido.codigo);
        });

        colunaAcoes.appendChild(botao);
        linha.appendChild(colunaAcoes);

        lista.appendChild(linha);
    });
}


// VISUALIZAR DETALHES DO PEDIDO
function verDetalhes(codigo) {
    const pedido = pedidos.find(p => p.codigo === codigo);

    if (!pedido) return;

    const modalExistente = document.getElementById("modalPedido");

    if (modalExistente) {
        modalExistente.remove();
    }

    const modal = document.createElement("div");
    modal.id = "modalPedido";

    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.75);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 999;
        padding: 20px;
    `;

    // Estrutura fixa (sem dados do pedido)
    modal.innerHTML = `
        <div style="
            background:#191a1e;
            padding:30px;
            border-radius:8px;
            width:100%;
            max-width:500px;
            border:1px solid #33353d;
        ">

            <h2 id="tituloModal" style="margin-bottom:20px;"></h2>

            <div id="dadosModal"></div>

            <hr style="border:1px solid #33353d; margin:20px 0;">

            <label>Status do pedido:</label>

            <select id="novoStatus" style="
                width:100%;
                padding:12px;
                margin-top:10px;
                margin-bottom:20px;
                background:#101114;
                color:white;
                border:1px solid #33353d;
                border-radius:5px;
            ">
                <option value="Aguardando pagamento">Aguardando pagamento</option>
                <option value="Aprovado">Aprovado</option>
                <option value="Em processamento">Em processamento</option>
                <option value="Concluído">Concluído</option>
                <option value="Cancelado">Cancelado</option>
            </select>

            <div style="display:flex; gap:10px;">
                <button id="salvarStatus" style="flex:1;">
                    Salvar status
                </button>

                <button id="fecharModal" style="
                    flex:1;
                    background:#33353d;
                ">
                    Fechar
                </button>
            </div>

        </div>
    `;

    document.body.appendChild(modal);

    // Dados do pedido entram como texto puro (seguro)
    document.getElementById("tituloModal").textContent =
        "Pedido #" + pedido.codigo;

    const campos = [
        ["Cliente", pedido.cliente],
        ["Data", pedido.data],
        ["Produto", pedido.produtos],
        ["Valor", formatarValor(pedido.valor)],
        ["Pagamento", pedido.pagamento],
        ["Status do pagamento", pedido.statusPagamento]
    ];

    const areaDados = document.getElementById("dadosModal");

    campos.forEach(function(campo) {
        const paragrafo = document.createElement("p");
        const rotulo = document.createElement("strong");

        rotulo.textContent = campo[0] + ": ";

        paragrafo.appendChild(rotulo);
        paragrafo.appendChild(document.createTextNode(campo[1]));
        areaDados.appendChild(paragrafo);
    });

    document.getElementById("novoStatus").value = pedido.status;

    // SALVAR ALTERAÇÃO
    document.getElementById("salvarStatus").onclick = function() {
        const novoStatus = document.getElementById("novoStatus").value;

        pedido.status = novoStatus;

        // Atualização automática do status do pagamento
        if (novoStatus === "Aguardando pagamento") {
            pedido.statusPagamento = "Pendente";
        } else if (novoStatus === "Cancelado") {
            pedido.statusPagamento = "Cancelado";
        } else if (
            novoStatus === "Aprovado" ||
            novoStatus === "Em processamento" ||
            novoStatus === "Concluído"
        ) {
            pedido.statusPagamento = "Aprovado";
        }

        modal.remove();

        atualizarIndicadores();
        mostrarPedidos();

        alert("Pedido atualizado com sucesso!");
    };

    // FECHAR MODAL
    document.getElementById("fecharModal").onclick = function() {
        modal.remove();
    };

    // FECHAR CLICANDO FORA
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.remove();
        }
    };
}


// EVENTOS DE PESQUISA E FILTRO
document.getElementById("pesquisaPedido")
    .addEventListener("input", mostrarPedidos);

document.getElementById("filtroStatus")
    .addEventListener("change", mostrarPedidos);


// INICIALIZAÇÃO
atualizarIndicadores();
mostrarPedidos();