import { formatoPreco, nomesCategorias } from "./cartoes.mjs";

const modal = document.querySelector("#detalhesProduto");

export function abrirModal(produto) {
    modal.innerHTML = `
        <div class="modal-conteudo">
            <button type="button" id="fecharModal" aria-label="Fechar">&times;</button>
            <h2 id="tituloModal">${produto.nome}</h2>
            <p><strong>Categoria:</strong> ${nomesCategorias[produto.categoria]}</p>
            <p><strong>Indicado para:</strong> ${produto.animal}</p>
            <p><strong>Preço:</strong> ${formatoPreco.format(produto.preco)}</p>
            <p>${produto.descricao}</p>
        </div>`;

    modal.showModal();

    // O botão é recriado a cada abertura, por isso é buscado depois do innerHTML
    modal.querySelector("#fecharModal").addEventListener("click", () => {
        modal.close();
    });
}

// Fecha ao clicar fora: no ::backdrop o alvo do clique é o próprio dialog
modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        modal.close();
    }
});