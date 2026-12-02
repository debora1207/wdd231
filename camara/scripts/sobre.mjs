import { pontosInteresse } from '../dados/pontos-interesse.mjs';

const cartoes = document.querySelector('#cartoes');
const modal = document.querySelector('#modalInteresse');
const modalTitulo = document.querySelector('#modalTitulo');
const modalEndereco = document.querySelector('#modalEndereco');
const modalDetalhes = document.querySelector('#modalDetalhes');
const areaVisita = document.querySelector('#areaVisita');
const mensagemVisita = document.querySelector('#mensagemVisita');
const fecharVisita = document.querySelector('#fecharVisita');


function criarCartao(ponto, indice) {
    const cartao = document.createElement('article');
    cartao.classList.add('cartao', 'interesse');
    // Nome da área da grade (c1 a c8) usada em grid-template-areas no sobre.css
    cartao.style.gridArea = `c${indice + 1}`;

    const titulo = document.createElement('h2');
    titulo.textContent = ponto.nome;

    const figura = document.createElement('figure');
    const imagem = document.createElement('img');
    imagem.setAttribute('src', `imagens/${ponto.imagem}`);
    imagem.setAttribute('alt', ponto.alt);
    imagem.setAttribute('loading', 'lazy');
    imagem.setAttribute('width', '300');
    imagem.setAttribute('height', '200');
    figura.appendChild(imagem);

    const endereco = document.createElement('address');
    endereco.textContent = ponto.endereco;

    const descricao = document.createElement('p');
    descricao.textContent = ponto.descricao;

    const botao = document.createElement('button');
    botao.setAttribute('type', 'button');
    botao.textContent = 'Saiba mais';
    botao.addEventListener('click', () => abrirModal(ponto));

    cartao.append(titulo, figura, endereco, descricao, botao);
    return cartao;
}

function exibirCartoes() {
    pontosInteresse.forEach((ponto, indice) => cartoes.appendChild(criarCartao(ponto, indice)));
}


function abrirModal(ponto) {
    modalTitulo.textContent = ponto.nome;
    modalEndereco.textContent = ponto.endereco;
    modalDetalhes.textContent = ponto.detalhes;
    modal.showModal();
}

modal.querySelector('.fechar').addEventListener('click', () => modal.close());

// Fecha ao clicar fora da janela (a tecla Esc já funciona por padrão)
modal.addEventListener('click', (evento) => {
    if (evento.target === modal) {
        modal.close();
    }
});


const CHAVE_VISITA = 'camara-sobre-ultima-visita';
const MILISSEGUNDOS_POR_DIA = 1000 * 60 * 60 * 24;

function criarMensagemVisita(ultimaVisita, agora) {
    if (ultimaVisita === null) {
        return 'Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.';
    }

    const dias = Math.floor((agora - ultimaVisita) / MILISSEGUNDOS_POR_DIA);

    if (dias < 1) {
        return 'Já voltou? Que legal!';
    }

    return `Seu último acesso foi há ${dias} ${dias === 1 ? 'dia' : 'dias'}.`;
}

function exibirMensagemVisita() {
    const agora = Date.now();
    let ultimaVisita = null;

    try {
        const salvo = localStorage.getItem(CHAVE_VISITA);
        if (salvo !== null && !Number.isNaN(Number(salvo))) {
            ultimaVisita = Number(salvo);
        }
        localStorage.setItem(CHAVE_VISITA, String(agora));
    } catch (erro) {
        // Se o navegador bloquear o localStorage, a página funciona do mesmo jeito
        console.error('Não foi possível usar o localStorage:', erro);
    }

    mensagemVisita.textContent = criarMensagemVisita(ultimaVisita, agora);
    areaVisita.hidden = false;
}

fecharVisita.addEventListener('click', () => {
    areaVisita.hidden = true;
});


exibirCartoes();
exibirMensagemVisita();