import PromptSync from "prompt-sync"
const prompt = PromptSync()

let animais = ['Leão', 'Girafa', 'Elefante', 'Tigre', 'Coelho']

let quantidade = Number(prompt('Quer inserir quantos animais?'))
for(let i = 1; i<=quantidade; i++){
    animais.push(prompt('Digite o nome do animal:'))
    
}
console.log('Lista de Animais: ', animais)
console.log('quantidade de animais: ', animais.length)
 let opcao = Number(prompt('Digite: 1.Remover o primeiro animal: , 2.Remover o último animal: , 3.Busque um animal:'))
 switch (opcao){
    case 1:
        animais.shift()
        console.log('remover o primeiro animal', animais)
        break 
        case 2:
            animais.pop()
            console.log('Remover o último animal', animais)
            break
            case 3:
                let pesquise = prompt('Digite o nome do animal:')
                if(animais.includes(pesquise)){
                     console.log('O animal está cadastrado')
                }else{
                    console.log('O animal não está cadastrado')
                }
    
                break
                default:
                    console.log('Opção inválida')
 }