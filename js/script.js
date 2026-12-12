// Atributos
let forca = document.getElementById("ForBase");
let destreza = document.getElementById("desBase");
let constituicao = document.getElementById("conBase");
let inteligencia = document.getElementById("intBase");
let sabedoria = document.getElementById("sabBase");
let carisma = document.getElementById("carBase");

// D20
let forD20 = document.getElementById("forD20");
let desD20 = document.getElementById("desD20");
let conD20 = document.getElementById("conD20");
let intD20 = document.getElementById("intD20");
let sabD20 = document.getElementById("sabD20");
let carD20 = document.getElementById("carD20");

// Modificadores
let forMod = document.getElementById("forMod");
let desMod = document.getElementById("desMod");
let conMod = document.getElementById("conMod");
let intMod = document.getElementById("intMod");
let sabMod = document.getElementById("sabMod");
let carMod = document.getElementById("carMod");

// Total
let forTotal = document.getElementById("forTotal");
let desTotal = document.getElementById("desTotal");
let conTotal = document.getElementById("conTotal");
let intTotal = document.getElementById("intTotal");
let sabTotal = document.getElementById("sabTotal");
let carTotal = document.getElementById("carTotal");

// botoes
let botaoDado = document.getElementById("dado");
let CalcularBotao = document.getElementById("calcular");
let ResetarBotao = document.getElementById("resetar");

CalcularBotao.addEventListener("click", calcular);
ResetarBotao.addEventListener("click", recarregarPagina);
botaoDado.addEventListener("click", camposD20);


function gerarNumeroAleatorio(){
    let array_num_aleatorio = [];
    for(let i=0; i<6; i++){
        array_num_aleatorio[i] = Math.floor(20 * Math.random() + 1);
    }
    return array_num_aleatorio;
}

function camposD20(){
    let num_d20 = gerarNumeroAleatorio();

    forD20.value = num_d20[0];
    desD20.value = num_d20[1];
    conD20.value = num_d20[2];
    intD20.value = num_d20[3];
    sabD20.value = num_d20[4];
    carD20.value = num_d20[5];

    modificador(num_d20);
}

function modificador(num_aleatorios){
    const num_d20 = num_aleatorios;
    let mod = []

    num_d20.forEach(val => {
        mod.push(Math.floor((val-10)/2));
    });

    forMod.value = mod[0];
    desMod.value = mod[1];
    conMod.value = mod[2];
    intMod.value = mod[3];
    sabMod.value = mod[4];
    carMod.value = mod[5];

}

function calcular(){
    forTotal.value = Number(forD20.value) + Number(forMod.value);
    desTotal.value = Number(desD20.value) + Number(desMod.value);
    conTotal.value = Number(conD20.value) + Number(conMod.value);
    intTotal.value = Number(intD20.value) + Number(intMod.value);
    sabTotal.value = Number(sabD20.value) + Number(sabMod.value);
    carTotal.value = Number(carD20.value) + Number(carMod.value);
}

function recarregarPagina(){
    window.location.reload(true);
}