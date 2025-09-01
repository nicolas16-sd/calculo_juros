/**********************************************************************************
 * Objetivo: Criar as funções de cálculo e mensagem
 * Autor: Nicolas dos Santos Durão
 * Data: 05/08/2025
 * Versão: 1.0
 * *********************************************************************************/

function calcularJuros(valor1, valor2, valor3, valor4) {
    let capitalInicial = valor1
    let taxaDeJuros = valor2
    let numeroDeParcelas = valor3
    let tempoAnos = valor4

    let montanteFinal = capitalInicial * Math.pow((1 + taxaDeJuros/numeroDeParcelas), numeroDeParcelas * tempoAnos)  
    return montanteFinal
}

function mensagemCliente(nome, produto, valor, valorJuros, numeroParcelas, valorTempo) {
    let nomeCliente = nome
    let nomeProduto = produto
    let capitalInicial = valor
    let taxaDeJuros = valorJuros
    let numeroDeParcelas = numeroParcelas
    let tempoAnos = valorTempo

    let montanteFinal = calcularJuros(valor, valorJuros, numeroParcelas, valorTempo)

    let alert = (`******************* [VIVA MODA] *******************
Muito obrigado por realizar a sua compra conosco Sr(a) ${nome}.
A compra do produto ${produto}, tem um valor de: ${valor}.
A sua compra será parcelada em ${numeroParcelas} vezes e o Sr(a) pagará: ${montanteFinal.toLocaleString ('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}R$
Muito obrigado por escolher a [VIVA MODA].
*******************************************************
`)

return alert

      
}

module.exports = {
    calcularJuros,
    mensagemCliente
}