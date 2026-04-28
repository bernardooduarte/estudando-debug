function calcularSoma(limite){
    let soma = 0;
    for(let i = 1; i <= limite; i++){
        soma += i;
    }
    return soma;
}

function verificarNumero(numero){
    let resultado;
    switch(true){
        case (numero > 10):
        resultado = "Maior que 10";
        break;
        case (numero === 10):
            resultado = "Igual a 10";
            break;
        default:
            resultado = "Menor que 10";
    }
    return resultado;
}

function contarRegressiva(inicio){
    let contador = inicio;
    while (contador > 0){
        console.log("Contagem: " + contador);
        contador--;
    }
    console.log("Fim da contagem!");
}

const meuLimite = 5;
const minhaSoma = calcularSoma(meuLimite);
console.log("A soma é: " + minhaSoma);

const meuNumero = 10;
const statusNumero = verificarNumero(meuNumero);
console.log("O número é: " + statusNumero);

contarRegressiva(3);