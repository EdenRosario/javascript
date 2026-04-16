function* perguntas(){
    const nome = yield 'Qual o seu nome?'
    const esporte = yield 'Qual o seu esporte favorito?'
    return `O seu nome é ${nome} e seu esporte favorito é ${esporte}`
}
const itp=perguntas()
console.log(itp.next().value)
console.log(itp.next('Eden').value)
console.log(itp.next('Futebol').value)