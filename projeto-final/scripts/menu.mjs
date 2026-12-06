const botaoMenu = document.querySelector("#botaoMenu");
const iconeMenu = document.querySelector(".icone-menu");
const menuPrincipal = document.querySelector("#menuPrincipal");

botaoMenu.addEventListener("click", () => {
    const aberto = menuPrincipal.classList.toggle("aberto");

    botaoMenu.setAttribute("aria-expanded", aberto);
    iconeMenu.innerHTML = aberto ? "&times;" : "&#9776;";
});