const listaEntregas = document.getElementById("listaEntregas");
const pesquisa = document.getElementById("pesquisaEntrega");
const filtroStatus = document.getElementById("filtroStatus");
const modal = document.getElementById("modalEntrega");
const formulario = document.getElementById("formEntrega");
const campoEntregador = document.getElementById("entregador");
const campoStatus = document.getElementById("statusEntrega");

let entregaSelecionada = null;

// Entregadores temporários (depois virão da tela de Funcionários)
const entregadores = [
    "Carlos Mendes",
    "Fernanda Rocha",
    "Rafael Souza"
];

// DADOS TEMPORÁRIOS DAS ENTREGAS
let entregas = [
    {
        codigo: 3001,
        pedido: 1001,
        cliente: "João Silva",
        endereco: "Rua das Flores, 120 - Centro",
        entregador: "Carlos Mendes",
        previsao: "16/11/2026",
        status: "Em rota"
    },
    {
        codigo: 3002,
        pedido: 1003,
        cliente: "Carlos Santos",
        endereco: "Av. Principal, 850 - Bairro Novo",
        entregador: "",
        previsao: "17/11/2026",
        status: "Aguardando envio"
    },
    {
        codigo: 3003,
        pedido: 1004,
        cliente: "Ana Costa",
        endereco: "Rua do Comércio, 45 - Centro",
        entregador: "Fernanda Rocha",
        previsao: "14/11/2026",
        status: "Entregue"
    },
    {
        codigo: 3004,
        pedido: 1005,
        cliente: "Pedro Lima",
        endereco: "Rua da Paz, 300 - Jardim",
        entregador: "",
        previsao: "15/11/2026",
        status: "Cancelada"
    }
];

// Classe de cor de cada status
function classeStatus(status) {
    const classes = {
        "Aguardando envio": "aguardando",
        "Em rota": "rota",
        "Entregue": "entregue",
        "Cancelada": "cancelada"
    };

    return classes[status];
}

// Preencher a lista de entregadores no formulário
function carregarEntregadores() {
    const semEntregador = document.createElement("option");
    semEntregador.value = "";
    semEntregador.textContent = "Não atribuído";
    campoEntregador.appendChild(semEntregador);

    entregadores.forEach(function(nome) {
        const opcao = document.createElement("option");
        opcao.value = nome;
        opcao.textContent = nome;
        campoEntregador.appendChild(opcao);
    });
}

// Atualizar indicadores
function atualizarIndicadores() {
    document.getElementById("totalEntregas").textContent =
        entregas.length;

    document.getElementById("aguardandoEnvio").textContent =
        entregas.filter(e => e.status === "Aguardando envio").length;

    document.getElementById("emRota").textContent =
        entregas.filter(e => e.status === "Em rota").length;

    document.getElementById("entregues").textContent =
        entregas.filter(e => e.status === "Entregue").length;
}

// Mostrar entregas na tabela
function mostrarEntregas() {
    listaEntregas.innerHTML = "";

    atualizarIndicadores();

    const termo = pesquisa.value.toLowerCase();
    const filtro = filtroStatus.value;

    const encontradas = entregas.filter(function(entrega) {
        const combinaPesquisa =
            entrega.codigo.toString().includes(termo) ||
            entrega.pedido.toString().includes(termo) ||
            entrega.cliente.toLowerCase().includes(termo);

        const combinaStatus =
            filtro === "" || entrega.status === filtro;

        return combinaPesquisa && combinaStatus;
    });

    if (encontradas.length === 0) {
        const linhaVazia = document.createElement("tr");
        const colunaVazia = document.createElement("td");

        colunaVazia.colSpan = 8;
        colunaVazia.style.textAlign = "center";
        colunaVazia.style.color = "#aaa";
        colunaVazia.textContent = "Nenhuma entrega encontrada.";

        linhaVazia.appendChild(colunaVazia);
        listaEntregas.appendChild(linhaVazia);
        return;
    }

    encontradas.forEach(function(entrega) {
        const linha = document.createElement("tr");

        const valores = [
            "#" + entrega.codigo,
            "#" + entrega.pedido,
            entrega.cliente,
            entrega.endereco,
            entrega.entregador || "Não atribuído",
            entrega.previsao
        ];

        valores.forEach(function(valor) {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        // Coluna do status (etiqueta colorida)
        const colunaStatus = document.createElement("td");
        const etiqueta = document.createElement("span");

        etiqueta.className = "status " + classeStatus(entrega.status);
        etiqueta.textContent = entrega.status;

        colunaStatus.appendChild(etiqueta);
        linha.appendChild(colunaStatus);

        // Coluna das ações
        const colunaAcoes = document.createElement("td");
        const botao = document.createElement("button");

        botao.className = "btn-edit";
        botao.textContent = "Detalhes";
        botao.dataset.codigo = entrega.codigo;

        colunaAcoes.appendChild(botao);
        linha.appendChild(colunaAcoes);

        listaEntregas.appendChild(linha);
    });
}

// Abrir a janela de detalhes
listaEntregas.addEventListener("click", function(event) {
    const botao = event.target.closest(".btn-edit");

    if (!botao) return;

    entregaSelecionada = Number(botao.dataset.codigo);

    const entrega = entregas.find(e => e.codigo === entregaSelecionada);

    if (!entrega) return;

    document.getElementById("tituloModal").textContent =
        "Entrega #" + entrega.codigo;

    document.getElementById("infoPedido").textContent =
        "#" + entrega.pedido;

    document.getElementById("infoCliente").textContent =
        entrega.cliente;

    document.getElementById("infoEndereco").textContent =
        entrega.endereco;

    document.getElementById("infoPrevisao").textContent =
        entrega.previsao;

    campoEntregador.value = entrega.entregador;
    campoStatus.value = entrega.status;

    modal.style.display = "flex";
});

// Fechar a janela
function fecharModal() {
    modal.style.display = "none";
    entregaSelecionada = null;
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

// Salvar alterações
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const entregador = campoEntregador.value;
    const status = campoStatus.value;

    if ((status === "Em rota" || status === "Entregue") && entregador === "") {
        alert("Escolha um entregador para colocar a entrega em rota ou como entregue.");
        return;
    }

    entregas = entregas.map(function(entrega) {
        if (entrega.codigo === entregaSelecionada) {
            return { ...entrega, entregador: entregador, status: status };
        }

        return entrega;
    });

    alert("Entrega atualizada com sucesso!");

    fecharModal();
    mostrarEntregas();
});

// Pesquisa e filtro
pesquisa.addEventListener("input", mostrarEntregas);
filtroStatus.addEventListener("change", mostrarEntregas);

// Inicialização
carregarEntregadores();
mostrarEntregas();