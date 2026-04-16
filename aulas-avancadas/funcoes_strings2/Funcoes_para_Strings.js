let nome = new String("Eden Carlos Rosario")
let nome2 = new String("Eden Carlos Rosario")
console.log(nome)
//compara as strings, se retornar 0 elas são iguais se não elas são diferentes
console.log(nome.localeCompare(nome2))
//altera  a sequecia de caracteres que vc quiser, primeiro selecionando aonde mudar e depois os caracteres que irao substituilos
console.log(nome.replace("Rosario", "Santos"))
//Retorna a posicao inicial da sequencia de caracteres que vc esta procurando
console.log(nome.search("Eden"))
//Faz um recorte a partir da posicao que vc passar
let Sobre_Nome = nome.slice(5,11)
console.log(Sobre_Nome)
//Este metodo te entrega um array de acordo com o recorte que vc passar, ex: vou passar um recorte no espaçamento entre os nomes
console.log(nome.split(" "))
//Entregou este array:  ['Eden', 'Carlos', 'Rosario']

//Faz basicamente a mesma coisa que Slice()
let Primeiro_Nome = nome.substring(0,4)
console.log(Primeiro_Nome)

//Este pega o inico que vc passa e quantas posições ele vai pular ate chegar aonde vc quer que ele faça o recorte
let Ultimo_Nome = nome.substr(12,7)
console.log(Ultimo_Nome)
//retorna isso Rosario

//Transforma a string toda em MAISCULA
let Maisculo = nome.toUpperCase()
console.log(Maisculo)

//Transfora toda string em miniscula
let Minusculo = nome.toLowerCase()
console.log(Minusculo)



