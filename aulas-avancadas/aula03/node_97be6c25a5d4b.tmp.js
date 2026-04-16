function aluno(nome, nota){
 this.nome = nome
 this.nota = nota
  this.dados_arrow = function(){
    setTimeout(()=>{
        return `Aluno: ${this.nome} Nota: ${this.nota}`
    })
  }
}

const resultado = new aluno('Eden Carlos ', 10)
console.log(resultado)
