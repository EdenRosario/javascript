function aluno(nome, nota){
    this.nome = nome
    this.nota = nota
    console.log(nome)
    console.log(nota)
}
aluno('Eden', 10)
//Basicamente ele faz referencia ao parametro que é passado sem precisar criar uma variavel diferente pra receber o parametro