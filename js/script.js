
// JOGO DO COFRE SECRETO

const LIMITE_TENTATIVAS = 7;

let numeroSecreto;
let tentativas;
let jogoEncerrado;


// ELEMENTOS HTML

const input = document.getElementById("senha");

const botao = document.getElementById("verificar");

const mensagem = document.getElementById("mensagem");

const contador = document.getElementById("contador");

const restantes = document.getElementById("restantes");

const alerta = document.getElementById("alerta");

const overview = document.getElementById("overview");

const resultado = document.getElementById("resultado");

const reiniciar = document.getElementById("reiniciar");

const jogarNovamente = document.getElementById("jogarNovamente");

const imagemCofre = document.getElementById("imagemCofre");

const cartao = document.querySelector(".cartao");


// GERAR SENHA ALEATÓRIA

function sortearSenha() {

    return Math.floor(Math.random() * 50) + 1;

}


// ATUALIZAR CONTADOR

function atualizarPlacar() {

    const quantidadeRestante =
        LIMITE_TENTATIVAS - tentativas;

    contador.textContent = tentativas;

    restantes.textContent = quantidadeRestante;


    // ALERTA QUANDO RESTAREM 2 TENTATIVAS

    if (quantidadeRestante === 2 && !jogoEncerrado) {

        alerta.classList.add("visivel");

    } else {

        alerta.classList.remove("visivel");

    }

}


// MOSTRAR MENSAGEM

function mostrarMensagem(texto, tipo = "") {

    mensagem.textContent = texto;

    mensagem.className = "mensagem";

    if (tipo) {

        mensagem.classList.add(tipo);

    }

}


// TENTAR ABRIR O COFRE

function tentarAbrir() {

    if (jogoEncerrado) return;

    const texto = input.value.trim();

    const numero = Number(texto);


    // VERIFICAR NÚMERO DIGITADO

    if (
        texto === "" ||
        !Number.isInteger(numero) ||
        numero < 1 ||
        numero > 50
    ) {

        mostrarMensagem(
            "Digite um número inteiro entre 1 e 50.",
            "erro"
        );

        input.focus();

        return;

    }


    // CONTABILIZAR TENTATIVA

    tentativas++;

    atualizarPlacar();


    // SE ACERTAR A SENHA

    if (numero === numeroSecreto) {

        jogoEncerrado = true;

        mostrarMensagem(
            "Cofre desbloqueado!",
            "sucesso"
        );


        // TROCAR IMAGEM DO COFRE

        imagemCofre.src = "imagens/cofreaberto.png";

        imagemCofre.alt = "Cofre aberto";


        // ANIMAÇÃO

        cartao.classList.add("aberto");


        // BLOQUEAR CAMPO E BOTÃO

        input.disabled = true;

        botao.disabled = true;

        alerta.classList.remove("visivel");


        // MOSTRAR QUANTIDADE DE TENTATIVAS

        resultado.textContent =
            `Você descobriu a senha em ${tentativas} ${
                tentativas === 1 ? "tentativa" : "tentativas"
            }!`;


        // ABRIR CAIXA SUSPENSA

        overview.hidden = false;

        jogarNovamente.focus();

        return;

    }


    // SE ACABAREM AS 7 TENTATIVAS

    if (tentativas === LIMITE_TENTATIVAS) {

        jogoEncerrado = true;

        mostrarMensagem(
            `Suas 7 tentativas acabaram. A senha era ${numeroSecreto}. Clique em Reiniciar jogo para tentar novamente.`,
            "erro"
        );

        input.disabled = true;

        botao.disabled = true;

        alerta.classList.remove("visivel");

        return;

    }


    // SE A SENHA FOR MAIOR

    if (numeroSecreto > numero) {

        mostrarMensagem("A senha é maior!");

    }

    // SE A SENHA FOR MENOR

    else {

        mostrarMensagem("A senha é menor!");

    }


    input.value = "";

    input.focus();

}


// REINICIAR JOGO

function iniciarNovoJogo() {

    numeroSecreto = sortearSenha();

    tentativas = 0;

    jogoEncerrado = false;


    // VOLTAR PARA A IMAGEM DO COFRE FECHADO

    imagemCofre.src = "imagens/cofrefechado.png";

    imagemCofre.alt = "Cofre fechado";

    cartao.classList.remove("aberto");


    // LIBERAR CAMPO E BOTÃO

    input.disabled = false;

    botao.disabled = false;

    input.value = "";


    // FECHAR CAIXA DE SUCESSO

    overview.hidden = true;


    // ESCONDER ALERTA

    alerta.classList.remove("visivel");


    mostrarMensagem("O cofre está bloqueado. Boa sorte!");

    atualizarPlacar();

    input.focus();

}


// EVENTOS DOS BOTÕES

botao.addEventListener("click", tentarAbrir);

reiniciar.addEventListener("click", iniciarNovoJogo);

jogarNovamente.addEventListener("click", iniciarNovoJogo);


// APERTAR ENTER PARA TENTAR ABRIR

input.addEventListener("keydown", function(evento) {

    if (evento.key === "Enter") {

        tentarAbrir();

    }

});


// INICIAR PRIMEIRA PARTIDA

iniciarNovoJogo();
