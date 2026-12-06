const CHAVE_FAVORITOS = "mansao-favoritos";
const CHAVE_CATEGORIA = "mansao-categoria";

export function lerFavoritos() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) ?? [];
    } catch {
        return [];
    }
}

export function salvarFavoritos(ids) {
    try {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(ids));
    } catch {
        // Sem armazenamento disponível: o site continua funcionando sem salvar.
    }
}

export function lerCategoria() {
    try {
        return localStorage.getItem(CHAVE_CATEGORIA) ?? "todas";
    } catch {
        return "todas";
    }
}

export function salvarCategoria(categoria) {
    try {
        localStorage.setItem(CHAVE_CATEGORIA, categoria);
    } catch {
        // Sem armazenamento disponível: o site continua funcionando sem salvar.
    }
}