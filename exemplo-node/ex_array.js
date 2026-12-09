import PromptSync from "prompt-sync"
const prompt = PromptSync()

let turma = []
for(let i = 0; i<9; i++){
turma[i] = prompt ('Digite seu nome: ')
}
console.log("turma: ", turma)
turma[1] = '2'
console.log("turma: ", turma)

turma.push('X') // add valor no final do array
turma.unshift('A') // add valor no inicio do array
console.log("turma: ", turma)

console.log('quantidade de elementos no Array: ', turma.length)

turma.pop() // retira vaqlor no final do array
turma.shift() // retira o valor do inicio do array
console.log("turma: ", turma.toString())
console.log("Fernanda: ", turma.includes('Fernanda'))
console.log("A: ", turma.includes('a'))
console.log("Fernanda: ", turma.indexOf('f'))
console.log("turma ao contrário: ", turma.reverse())
console.log('Array novo:', texto.split(''))