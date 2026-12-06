import { obterProdutos } from "./dados.mjs";
import { lerFavoritos, salvarFavoritos, lerCategoria, salvarCategoria } from "./armazenamento.mjs";
import { exibirProdutos } from "./cartoes.mjs";
import { abrirModal } from "./modal.mjs";

const lista = document.querySelector("#listaProdutos");
const filtroCategoria = document.querySelector("#filtroCategoria");
const botaoFavoritos = document.querySelector("#soFavoritos");
const contagem = document.querySelector("#contagem");
const mensagemErro = document.querySelector("#mensagemErro");

let produtos = [];
let favoritos = lerFavoritos();
let soFavoritos = false;

function atualizar() {
    const categoria = filtroCategoria.value;

    const visiveis = produtos
        .filter((produto) => categoria === "todas" || produto.categoria === categoria)
        .filter((produto) => !soFavoritos || favoritos.includes(produto.id));

    exibirProdutos(visiveis, favoritos);

    const itens = visiveis.length === 1 ? "item" : "itens";
    const nomeFavoritos = favoritos.length === 1 ? "favorito" : "favoritos";
    contagem.textContent = visiveis.length === 0
        ? "Nenhum item encontrado."
        : `${visiveis.length} ${itens} • ${favoritos.length} ${nomeFavoritos}`;
}

function alternarFavorito(id) {
    favoritos = favoritos.includes(id)
        ? favoritos.filter((favorito) => favorito !== id)
        : [...favoritos, id];

    salvarFavoritos(favoritos);
    atualizar();

    // A lista é redesenhada: devolve o foco ao botão para quem usa o teclado
    lista.querySelector(`.favorito[data-id="${id}"]`)?.focus();
}

filtroCategoria.addEventListener("change", () => {
    salvarCategoria(filtroCategoria.value);
    atualizar();
});

botaoFavoritos.addEventListener("click", () => {
    soFavoritos = !soFavoritos;
    botaoFavoritos.setAttribute("aria-pressed", soFavoritos);
    atualizar();
});

lista.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");
    if (!botao) {
        return;
    }

    const id = Number(botao.dataset.id);

    if (botao.classList.contains("detalhes")) {
        abrirModal(produtos.find((produto) => produto.id === id));
    } else if (botao.classList.contains("favorito")) {
        alternarFavorito(id);
    }
});

async function iniciar() {
    produtos = await obterProdutos();

    if (produtos.length === 0) {
        mensagemErro.hidden = false;
        return;
    }

    filtroCategoria.value = lerCategoria();
    if (!filtroCategoria.value) {
        filtroCategoria.value = "todas";
    }

    atualizar();
}

iniciar();