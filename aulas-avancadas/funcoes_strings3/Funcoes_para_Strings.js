let nome = new String("Eden Carlos Rosario")
console.log(nome)
//Verificar se o inicio da string começa de acordo com o caratere ou os caracteres que vc passar
let Inicio_da_String = nome.startsWith("Eden")
console.log(Inicio_da_String)
//Retorna true ou false, mas nesse caso é true

//Verificar se o final da string encerra de acordo com o caratere ou os caracteres que vc passar
let Final_da_string = nome.endsWith("Rosario")
console.log(Final_da_string)
//Retorna true ou false, mas nesse caso é true

//Repete a string quantos vc passar para o metodo
let Nome_Repetido = nome.repeat(4)
console.log(Nome_Repetido)

//o metodo a abaixo tranforma em caracter de acordo com seu codigo interno, o que eu fiz?? peguei os codigos dos carateres de acordo com a sua posição e passei eles para as variaves

let E = nome.charCodeAt(0)
let d = nome.charCodeAt(1)
let e = nome.charCodeAt(2)
let n = nome.charCodeAt(3)

//Depois só armaezei os caracteres convertidos em uma variavel e exibi no console
let Meu_nome =  String.fromCodePoint(E,d,e,n)
console.log(Meu_nome)
