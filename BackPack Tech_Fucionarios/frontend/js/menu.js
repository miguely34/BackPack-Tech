// Marca em azul o item do menu que corresponde à página atual
(function () {
    const paginaAtual = window.location.pathname.split("/").pop();

    document.querySelectorAll(".sidebar .menu-item").forEach(function (item) {
        if (item.getAttribute("href") === paginaAtual) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
})();