const parametros = new URLSearchParams(window.location.search);
const mensagem = document.querySelector("#mensagem");
const resumo = document.querySelector("#resumo");

const animais = { cao: "Cão", gato: "Gato", outro: "Outro" };
const servicos = { consulta: "Consulta veterinária", banho: "Banho e tosa", vacina: "Vacinação" };
const periodos = { manha: "Manhã", tarde: "Tarde" };

function formatarData(texto) {
    const [ano, mes, dia] = texto.split("-");
    return `${dia}/${mes}/${ano}`;
}

function mostrarResumo() {
    const nome = parametros.get("nome");
    const pet = parametros.get("pet");

    mensagem.textContent = `Obrigada, ${nome}! Recebemos o pedido de agendamento do(a) ${pet}. ` +
        "Entraremos em contato para confirmar o horário.";

    const dados = [
        ["Tutor", nome],
        ["E-mail", parametros.get("email")],
        ["Telefone", parametros.get("telefone")],
        ["Pet", `${pet} (${animais[parametros.get("animal")] ?? "não informado"})`],
        ["Serviço", servicos[parametros.get("servico")] ?? "não informado"],
        ["Data preferida", formatarData(parametros.get("data"))],
        ["Período", periodos[parametros.get("periodo")] ?? "não informado"],
        ["Observações", parametros.get("observacoes") || "Nenhuma"]
    ];

    // textContent evita que o texto digitado no formulário seja interpretado como HTML
    dados.forEach(([rotulo, valor]) => {
        const termo = document.createElement("dt");
        const descricao = document.createElement("dd");
        termo.textContent = rotulo;
        descricao.textContent = valor;
        resumo.append(termo, descricao);
    });
}

if (parametros.has("nome") && parametros.has("pet") && parametros.has("data")) {
    mostrarResumo();
} else {
    mensagem.textContent = "Nenhum agendamento foi recebido. Preencha o formulário na página de contato.";
}