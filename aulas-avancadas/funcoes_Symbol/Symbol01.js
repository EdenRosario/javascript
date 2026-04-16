// const s1 = Symbol()
// const s2 = Symbol()
// const s3 = Symbol.for("Chave 1")
// const s4 = Symbol.for("chave 2")


// const vet = [s3, s4]
// vet.forEach((el) => {
//     console.log(el)
// })

// console.log(Symbol.keyFor(s3))
// console.log(Symbol.keyFor(s4))
// console.log("----------------------")

const nome = Symbol()
const idade = Symbol()
const posicao = Symbol()
const overal = Symbol()

const Jogador = {
    [nome]: "Eden",
    [idade]: "22",
    [posicao]: "Volante",
    [overal]: "80",
}

const valores = Object.values(Jogador)
const entradas = Object.entries(Jogador)
const chaves = Object.keys(Jogador)

console.log(Jogador[nome])
console.log(Jogador[idade])
console.log(Jogador[posicao])
console.log(Jogador[overal])

