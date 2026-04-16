function aluno(nome, nota){
 this.nome = nome
 this.nota = nota

    this.dados_arrow = function(){
        setTimeout(()=>{
            return `Nome: ${this.nome} Nota: ${this.nota}`
        /*console.log(this.nome)
        console.log(this.nota)*/
        }, 2000 )
    }
}

const resultado = new aluno('Eden Carlos', 10)
console.log(resultado)