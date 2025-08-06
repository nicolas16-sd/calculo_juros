/******************************************************************************************************
 * Objetivo: Realizar um sistema de cálculo de juros compostos
 * Autor: Nicolas dos Santos Durão
 * Data: 05/08/2025
 * Versão: 1.0 
 * ****************************************************************************************************/

const ERROR_MESSAGE_NAME = 'O campo "NOME" precisa ser preenchido!'
const ERROR_MESSAGE_PRODUCT = 'O campo "NOME DO PRODUTO" precisa ser preenchido'
const ERROR_MESSAGE = 'A informação inserida não está de acordo com as requisições pedidas.'


//Import do arquivo de cálculo dos juros compostos
var calculoJuros = require('./Módulo/juros.js')
var mensagemCliente = require('./Módulo/juros.js')

//Import da biblioteca readline
var readline = require('readline')

//Criação de objetos para gerar uma interface de entrada de dados via terminal
entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

entradaDeDados.question('Digite seu nome: ', function(nome){
    let nomeCliente = String(nome).toUpperCase()

    if(nomeCliente == ''){
        console.log(ERROR_MESSAGE_NAME)
        entradaDeDados.close()
    } else {
        entradaDeDados.question('Digite o nome do produto: ', function(produto){
            let nomeProduto = String(produto).toUpperCase()

            if(nomeProduto == ''){
                console.log(ERROR_MESSAGE_PRODUCT)
                entradaDeDados.close()
            } else {
                entradaDeDados.question('Insira o capital incial: ', function(valor1){
                    let capitalInicial = Number(valor1) 

                    if(valor1 == '' || valor1 < 0 || isNaN(valor1)) {
                        console.log(ERROR_MESSAGE)
                        entradaDeDados.close()
                    } else {
                        entradaDeDados.question('Insira a taxa de juros anual em percentual: ', function(valor2) {
                            let taxaDeJuros = Number(valor2) / 100

                            if(valor2 == '' || valor2 < 0 || isNaN(valor2)) {
                                console.log(ERROR_MESSAGE)
                                entradaDeDados.close()
                            } else {
                                entradaDeDados.question('Insira o número de parcelas: ', function(valor3){
                                    let numeroDeParcelas = Number(valor3)

                                    if(valor3 == '' || valor3 < 0 || isNaN(valor3)) {
                                        console.log(ERROR_MESSAGE)
                                        entradaDeDados.close()
                                    } else {
                                        entradaDeDados.question('Insira o tempo em que você pretende pagar o produto: ', function(valor4){
                                            let tempoAnos = Number(valor4)

                                            if(valor4 == '' || valor4 < 0 || isNaN(valor4)){
                                                console.log(ERROR_MESSAGE)
                                                entradaDeDados.close()
                                            } else {
                                                //Chama a função de cálculo de juros
                                                let montanteFinal = calculoJuros.calcularJuros(capitalInicial, taxaDeJuros, numeroDeParcelas, tempoAnos)
                                                let alert = mensagemCliente.mensagemCliente(nomeCliente, nomeProduto, capitalInicial, taxaDeJuros, numeroDeParcelas, tempoAnos)
                                                
                                                if(montanteFinal){
                                                    console.log(alert)
                                                    entradaDeDados.close()
                                                }
                                               
                                                
                                            } 
                                        })
                                    }
                                })
                            }
                        })
                
                    }
                })
            }
        })
    } 
})