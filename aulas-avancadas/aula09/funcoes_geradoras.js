function* cores(){
    yield 'Vermelho'
    yield 'Azul'
    yield 'Branco'
    yield 'Preto'
    yield 'Verde'
}

const itc = cores()
console.log(itc)
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
