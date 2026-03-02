let mario = document.querySelector('.mario');
let cano = document.querySelector('.cano');
let nuvem = document.querySelector('.nuvem');
let telaFim = document.querySelector('.fim');
let botaoReiniciar = document.querySelector('.reiniciar');

console.log('=== PARADA 01 ===');
console.log('Mario:', mario);
console.log('Cano:', cano);
console.log('Nuvem:', nuvem);
console.log('Tela de Fim:', telaFim);
console.log('Botão:', botaoReiniciar);

function pular(){
    
    mario.classList.add('pular');

    setTimeout(function(){
        mario.classList.remove('pular')
    }, 700);

}

document.addEventListener('keydown', function(){
    console.log('Tecla pressionada! chamando função pular()')

    pular();
})

document.addEventListener('click', function(){
    console.log('Click do Mouse! chamando função pular()')
    pular();
});

console.log('===== INICIANDO O LOOP DO JOGO =====');
console.log('Agora o jogo vai começar a verificar colisão....');

let loopDoJogo = setInterval(function(){
    let posicaoCano = cano.offsetLeft;

    let posicaoMario = +window.getComputedStyle(mario).bottom.replace('px', '');

    console.log('cano:', posicaoCano, 'Mario', posicaoMario);





})

//getComputerStyle = pega o estilo atual do elemento
// replace tira p 'px' do valor e o + na frente transforma em número
//---> +window.getComputedStyle(mario)
//---> Pergunta ao navegador: "Qual é a posição atual do Mario na tela"
//--->.bottom
//---> Pega a distância do Mario (em pixels)
//---> .replace
//---> Tira o px, deixando só o numero:"120"
//---> +window, só o +
//---> Transforma o texto "120" no número 120, para o JS fazer contas



