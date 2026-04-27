let listaDeNumerosSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTextoNaTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;
 if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function exibirMensagensIniciais() {
    exibirTextoNaTela('H1','jogo da pornografia');
    exibirTextoNaTela('p','quantas vezes você transou hoje entre 1 a 100?');
}
exibirMensagensIniciais();

function verificarChute() {
    let chute = document.querySelector('input').value;
    console.log(chute==numeroSecreto);

    if(chute == numeroSecreto) {
        exibirTextoNaTela('H1','se fudeu');
        let palavratentativas = 'tentativas'>1 ? 'tentativas' : 'tentativa';
        let mensagemtentativas = `você acertou o número secreto ${numeroSecreto} em ${tentativas} ${palavratentativas}!`;
        exibirTextoNaTela('p', mensagemtentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        if(chute > numeroSecreto) {
            exibirTextoNaTela('p','comeu por tras');
        } else {    
            exibirTextoNaTela('p','comeu de frente');
        }
    }

    tentativas++;
    limparCampo();

}

function gerarNumeroAleatorio() {

    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quntidadeDeElementosNaLista = listaDeNumerosSorteados.length;


    if(quntidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];

    }



    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    }else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
       
   
}   


function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {

    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirTextoNaTela('H1','jogo da pornografia');
    exibirMensagensIniciais();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    
}  
