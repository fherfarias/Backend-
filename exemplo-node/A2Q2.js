import PromptSync from "prompt-sync"
const prompt = PromptSync()

let continuar
let itensPedido = 0
let total = 0
let totalPedido = 0

do {
    console.log(` ## CARDÁPIO ##
    1- Burguer - R$ 19,50
    ...
    7- Caipira - R$ 22,50
    `)
    let opcao = Number(prompt(`Digite de 1 a 7 para escolher seu pedido: `))
    let qtdade = Number(prompt(`Digite a quantidade: `))

    switch (opcao) {
        case 1:
            console.log('Pedido: ', qtdade, 'Burger\n Total:', qtdade * 19.50)
            total = qtdade * 19.50
            break
        //...
        case 7:
            total = qtdade * 22.50
            console.log('Pedido: ', qtdade, 'Caipira\n Total:', total)           
            break
        default:
            console.log('Número Inválido! Escolha de 1 a 7.')
    }
    totalPedido = totalPedido + total
    itensPedido = itensPedido + qtdade
    continuar = prompt('Desejar continuar S ou N? ').toLowerCase() //toUpperCase()
} while (continuar === 's')
console.log('## Nota do Pedido ##\nQuantidade de Itens: ', itensPedido,
    "\nTotal do Pedido: ", totalPedido)