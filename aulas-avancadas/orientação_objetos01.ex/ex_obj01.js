let Nome = document.querySelector("#f_nome")
let Idade = document.querySelector("#f_idade")
const Btn_Adicionar = document.querySelector("#Btn_add")
const Btn_Limpar = document.querySelector("#Btn_Limpar")
let Caixa_Resp = document.querySelector("#res")

function Cadastro(Pnome, Pidade){
        this.nome = Pnome,
        this.idade = Pidade,
    
    this.getNome=function() {
        return this.nome
    },
    this.getIdade=function() {
        return this.idade
    },
    this.Informacoes=function() {
        return [this.getNome(), this.getIdade()]
    },
    this.setNome=function(nome) {
        return this.nome = nome
    },
    this.setIdade=function(idade) {
        return this.idade = idade
    }  
}

let Cadastro_de_pessoas = []
Btn_Adicionar.addEventListener("click", () => {
    if ((Nome.value.length === 0) || (Idade.value.length === 0)) {
        window.alert("[ERRO!!] Preencha todos os campos")
    } else {
        const pessoa = new Cadastro(Nome.value, Idade.value)
        Cadastro_de_pessoas.push(pessoa)
        Caixa_Resp.innerHTML += `<ul> <li>Nome: ${pessoa.Informacoes()[0]} </br> Idade:${pessoa.Informacoes()[1]} </li> </br> </ul>`
        Nome.value = '';
        Idade.value = '';
        focus(Nome)
        console.log(Cadastro_de_pessoas)
    }
})
Btn_Limpar.addEventListener("click", () => {
    Nome.value = ''
    Idade.value = ''
})
