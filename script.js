// Pega os elementos do HTML com os quais vamos interagir
const nomeInput = document.getElementById('nomeInput');
const gerarBotao = document.getElementById('gerarBotao');
const elogioResultado = document.getElementById('elogioResultado');

// Cria uma lista (array) de elogios. Você pode adicionar quantos quiser!
const elogios = [
    "possui uma energia contagiante!",
    "tem um sorriso que ilumina o dia!",
    "é mais incrível que um unicórnio dançando!",
    "tem um coração de ouro.",
    "deveria ser a oitava maravilha do mundo.",
    "é a prova de que a perfeição existe.",
    "tem um talento especial para fazer os outros felizes."
];

// Adiciona um "ouvinte de evento" ao botão.
// Quando o botão for clicado, a função dentro dele será executada.
gerarBotao.addEventListener('click', () => {
    // Pega o nome que foi digitado no campo de texto
    const nome = nomeInput.value;

    // Se o nome não estiver em branco...
    if (nome) {
        // 1. Gera um número aleatório entre 0 e o tamanho da lista de elogios
        const indiceAleatorio = Math.floor(Math.random() * elogios.length);
        
        // 2. Pega o elogio que está na posição aleatória sorteada
        const elogioAleatorio = elogios[indiceAleatorio];

        // 3. Junta o nome com o elogio e exibe na tela
        elogioResultado.textContent = `${nome}, você ${elogioAleatorio}`;
    } else {
        // Se o campo de nome estiver vazio, exibe uma mensagem
        elogioResultado.textContent = "Por favor, digite seu nome para a mágica acontecer!";
    }
});