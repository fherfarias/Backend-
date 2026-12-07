import PromptSync from  "prompt-sync"
const prompt = PromptSync()

console.log(`## CARDÁPIO ##
    1- Burguer - R$ 19.50
    2- Xburguer - R$ 21.50
    3- Xsalada - R$ 23.50
    4- Xbacon - R$ 24.50
    5- Xbacon Egg - R$ 25.50
    6- Xtudo - R$ 25.50
    7- Caipira - R$ 22.50`)

    let opcao = Number(prompt('Digite de 1 a 7 para escolher seu pedido:'))
   let quantidade = Number(prompt('Digite a Quantidade: '))
    switch(opcao){
case 1:
    console.log('Pedido:', quantidade, 'XBurguer\n Total:', quantidade*19.50)
    break
    case 2:
    console.log('Pedido:', quantidade, 'XBurguer\n Total:', quantidade*21.50)
    break
    case 3:
    console.log('Pedido:', quantidade, 'Xsalada\n Total:', quantidade*23.50)
    break
    case 4:
    console.log('Pedido:', quantidade, 'XBacon\n Total:', quantidade*24.50)
    break
    case 5:
    console.log('Pedido:', quantidade, 'Xbacon Egg\n Total:', quantidade*25.50)
    break
    case 6:
    console.log('Pedido:', quantidade, 'Xtudo\n Total:', quantidade*25.50)
    break
    case 7:
    console.log('Pedido:', quantidade, 'Caipira\n Total:', quantidade*22.50)
    break
    default:
        console.log('Número inválido! Escolha de 1 a 7.')
    } 

    