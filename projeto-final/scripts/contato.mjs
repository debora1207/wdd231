const campoData = document.querySelector("#data");

function textoDaData(data) {
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return `${data.getFullYear()}-${mes}-${dia}`;
}

// Não permite escolher datas que já passaram
campoData.min = textoDaData(new Date());

// A loja fecha aos domingos
campoData.addEventListener("change", () => {
    if (!campoData.value) {
        campoData.setCustomValidity("");
        return;
    }

    const [ano, mes, dia] = campoData.value.split("-").map(Number);
    const domingo = new Date(ano, mes - 1, dia).getDay() === 0;

    campoData.setCustomValidity(domingo ? "Não atendemos aos domingos. Escolha outra data." : "");
    campoData.reportValidity();
});