let nome = new String("Eden Carloooosssss Rosssssarioooooo 12345678")
let nome2 = new String("Eden Carloooosssss Rosssssarioooooo 12345678")

let numeros = "1, 10, 100, 1000"

//primeiro parametro de uma expressao regular que vc poode utilizar é o "i", ele ignora se é maisculo ou minusculo

//exemplo de um metodo pra buscar um caractere com expressão regular "i", vai achar o caractere idependente se for maisculo ou minuculo
let Caractere = nome.search(/O/i)
console.log(Caractere)

//Agora usarei o parametro "g", este parametro faz um apanhado GLOBAL da string que vc esteja procurando.

let Todos_Caracteres = nome.match(/O/ig)
console.log(Todos_Caracteres)
//Ele retornou todos os "O"s 
// (3) ['o', 'o', 'o']
// 0
// : 
// "o"
// 1
// : 
// "o"
// 2
// : 
// "o"

//Neste exemplo usarei o metodo replace que substitui o caracter que eu selecionar, vou subistituir o "O" por santos

let Novo_Nome = nome.replace(/O/ig, "santos")
console.log(Novo_Nome)

//serve para fazer busca de "A" ate ate onde vc deseja, ex: [a-z] procura de a ate z
//outro exemplo: [1-9], procura de 1 ate 9.
console.log(nome.match(/[a-z|1-9]/ig))


//Metacaracteres 
console.log(`Busca por numeros: ${nome.match(/\d/ig)}`) //Numeros
console.log(`Busca por espaços: ${nome.match(/\s/ig)}`) //Espaços
console.log(`Busca por posições: ${nome.match(/\be/ig)}`)// posições e vc pode especificar o caracter que deseja passado assim /\be/ig 

//Quantificadores
console.log(nome2.match(/o+|s+/ig)) //busca todos, porem mesmo que o caracter se repita na mesma sentença, ainda sim ele entrega apenas 1 para que não se repita

console.log(numeros.match(/10/ig))//apenas os que são 10

console.log(numeros.match(/10+/ig))//apenas os que tem seu inicio em 10

console.log(numeros.match(/10*/ig)) // todos com inicio em 1

console.log(numeros.match(/10?/ig)) //os que tem inicio em 1 e em 10

