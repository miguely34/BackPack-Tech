
// Seleciona todos os itens do menu
const menuItems = document.querySelectorAll(".menu-item");

// Controla a seleção do menu lateral
menuItems.forEach(function(item) {

    item.addEventListener("click", function(event) {

        if (item.getAttribute("href") !== "#") {
    return;
}

        event.preventDefault();

        // Remove a seleção anterior
        menuItems.forEach(function(menu) {
            menu.classList.remove("active");
        });

        // Seleciona o item clicado
        item.classList.add("active");

        const pagina = item.dataset.page;

        // Por enquanto, apenas informa a seção selecionada
        if (pagina !== "Painel") {
            alert("A seção " + pagina + " será desenvolvida nas próximas etapas.");
        }

    });

});
