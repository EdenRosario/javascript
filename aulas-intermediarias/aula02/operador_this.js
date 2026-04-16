
function aluno  (nome, nota){
    // return `${this.nome = nome} ${this.nota = nota}`
    this.dados_arrow = function(){
        setTimeout(()=>{
            console.log(`${this.nome = nome} ${this.nota = nota}`)
            
        }, 1000)
    }
}
const resultado = new aluno("Eden", 10)
resultado.dados_arrow()