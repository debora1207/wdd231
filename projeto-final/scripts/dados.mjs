const URL_PRODUTOS = "dados/produtos.json";

export async function obterProdutos() {
    try {
        const resposta = await fetch(URL_PRODUTOS);

        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status} ao carregar ${URL_PRODUTOS}`);
        }

        return await resposta.json();
    } catch (erro) {
        console.error("Falha ao buscar os produtos:", erro);
        return [];
    }
}