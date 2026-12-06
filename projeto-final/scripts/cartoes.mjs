const listaProdutos = document.querySelector("#listaProdutos");

export const formatoPreco = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

export const nomesCategorias = {
    racoes: "Rações",
    acessorios: "Acessórios",
    higiene: "Higiene",
    servicos: "Serviços"
};

function criarCartao(produto, favorito) {
    const acao = favorito ? "Remover" : "Adicionar";
    const preposicao = favorito ? "dos" : "aos";

    return `
        <li class="produto">
            <img src="${produto.imagem}" alt="" width="200" height="150" loading="lazy">
            <div class="produto-corpo">
                <h2>${produto.nome}</h2>
                <p class="produto-info">${nomesCategorias[produto.categoria]} &bull; ${produto.animal}</p>
                <p class="preco">${formatoPreco.format(produto.preco)}</p>
                <div class="acoes">
                    <button type="button" class="detalhes" data-id="${produto.id}">Ver detalhes</button>
                    <button type="button" class="favorito${favorito ? " ativo" : ""}" data-id="${produto.id}"
                        aria-label="${acao} ${produto.nome} ${preposicao} favoritos">${favorito ? "&#9829;" : "&#9825;"}</button>
                </div>
            </div>
        </li>`;
}

export function exibirProdutos(lista, favoritos) {
    listaProdutos.innerHTML = lista
        .map((produto) => criarCartao(produto, favoritos.includes(produto.id)))
        .join("");
}