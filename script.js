// Número secreto entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Número máximo de tentativas
let maxTentativas = 10;

// Tentativas restantes
let tentativasRestantes = maxTentativas;

// Seleção dos elementos
const inputPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("btnChutar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

// Mostrar tentativas iniciais
tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

botaoChutar.addEventListener("click", function () {
    const palpite = parseInt(inputPalpite.value);

    // Validação do palpite
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100.";
        return;
    }

    // Reduz tentativas
    tentativasRestantes--;

    // Lógica do jogo
    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Você acertou!";
        botaoChutar.disabled = true;
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior.";
    } else {
        mensagem.textContent = "O número secreto é menor.";
    }

    // Atualiza tentativas
    tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Fim de jogo (perdeu)
    if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
        mensagem.textContent = `❌ Você perdeu! O número secreto era ${numeroSecreto}.`;
        botaoChutar.disabled = true;
    }

    inputPalpite.value = "";
    inputPalpite.focus();
});
