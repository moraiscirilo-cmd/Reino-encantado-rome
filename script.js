// Interações do Reino Encantado. O arquivo é carregado com defer em todas as páginas.
document.addEventListener("DOMContentLoaded", function () {
    // Animação de abertura que já existia na página inicial.
    const abertura = document.querySelector("#abertura");
    if (abertura) {
        window.addEventListener("load", function () {
            window.setTimeout(function () {
                abertura.classList.add("finalizada");
                window.setTimeout(function () {
                    abertura.style.display = "none";
                }, 2000);
            }, 6000);
        });
    }

    // Botão já existente na galeria: reinicia a animação dos cartões.
    const botaoGirar = document.querySelector("#botao-girar-princesas");
    if (botaoGirar) {
        botaoGirar.addEventListener("click", girarPrincesas);
    }

    // Controles pedidos no projeto: todos alteram somente o painel escolhido.
    const painel = document.querySelector("#painel-interativo");
    const seletorCor = document.querySelector("#cor-fundo");
    const botaoDestaque = document.querySelector("#botao-destaque");
    const botaoRestaurar = document.querySelector("#botao-restaurar");

    if (painel && seletorCor && botaoDestaque && botaoRestaurar) {
        const fundoInicial = "";
        const textoInicial = "";
        const fonteInicial = "";

        function mudarFundo() {
            painel.style.backgroundColor = seletorCor.value;
        }

        function destacarPainel() {
            painel.style.color = "#392052";
            painel.style.fontSize = "1.15rem";
        }

        function restaurarPainel() {
            painel.style.backgroundColor = fundoInicial;
            painel.style.color = textoInicial;
            painel.style.fontSize = fonteInicial;
            seletorCor.value = "#fff0f7";
        }

        seletorCor.addEventListener("change", mudarFundo);
        botaoDestaque.addEventListener("click", destacarPainel);
        botaoRestaurar.addEventListener("click", restaurarPainel);
    }
});

function girarPrincesas() {
    const princesas = document.querySelectorAll(".cartao-princesa");
    princesas.forEach(function (princesa) {
        princesa.classList.remove("girando");
        void princesa.offsetWidth;
        princesa.classList.add("girando");
    });
}
