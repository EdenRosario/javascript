let Nome = document.querySelector("#Inome")
let Blindagem = document.querySelector("#Iblindagem")
let Portas = document.querySelector("#Iportas")
let Municao = document.querySelector("#Imunicao")
const Bnt_Adicionar = document.querySelector("#Bnt_Adicionar")
const Caixa_Resultado = document.querySelector("#Caixa_Resp2")
const Radios = document.querySelectorAll('input[name="Nradio"]')
let Atributos = [Blindagem, Municao]

class Carro_Padrão {
    constructor(nome, portas) {
        this.nome = nome
        this.portas = portas
        this.ligar = undefined
        this.vel = 0
        this.cor = undefined
    }
    Ligar_Desligar = function () {
        this.ligar = true
    }
    Desligar = function () {
        this.ligar = false

    }
    setCor = function (cor) {
        this.cor = cor
    }
    Info = function () {
        return [
            `Nome: ${this.nome}`,
            `Portas: ${this.portas}`
        ]
    }
}

class Carro_Militar extends Carro_Padrão {
    constructor(nome, portas, blindagem, municao) {
        super(nome, portas)
        this.blindagem = blindagem
        this.municao = municao
        this.PTB = `KG:${5000.00}`
        this.setCor("Verde")
    }
    Info_Basicas = function () {
        return [
            `${this.nome}`,
            `${this.portas}`,
            `${this.cor}`,
            `${this.blindagem}`,
            `${this.municao}`,
            `${this.PTB}`
        ]
    }
}

class Carro_Normal extends Carro_Padrão {
    constructor(nome, portas) {
        super(nome, portas)
        this.PTB = `KG${2000.00}`
        this.setCor("Branco")
    }
    Info_Basicas = function () {
        return [
            this.nome,
            this.portas,
            this.cor,
            this.PTB
        ]
    }
}

const Radio_Militar = () => {
    const Carro = new Carro_Militar(Nome.value, Portas.value, Blindagem.value, Municao.value)
    let Paragrafo = document.createElement("p")
    Paragrafo.setAttribute("class", "Cadastro_Carro")
    Paragrafo.innerHTML = "Tipo: <span>MILITAR</span> </br> </br>"
    Paragrafo.innerHTML += `Nome: ${Carro.Info_Basicas()[0]} </br>`
    Paragrafo.innerHTML += `Portas: ${Carro.Info_Basicas()[1]} </br>`
    Paragrafo.innerHTML += `cor: ${Carro.Info_Basicas()[2]} </br>`
    Paragrafo.innerHTML += `Blindagem: ${Carro.Info_Basicas()[3]} </br>`
    Paragrafo.innerHTML += `Munição: ${Carro.Info_Basicas()[4]} </br>`
    Paragrafo.innerHTML += `Peso: ${Carro.Info_Basicas()[5]} </br>`
    Caixa_Resultado.appendChild(Paragrafo)
}
const Radio_Normal = () => {
    const Carro = new Carro_Normal(Nome.value, Portas.value)
    let Paragrafo = document.createElement("p")
    Paragrafo.setAttribute("class", "Cadastro_Carro")
    Paragrafo.innerHTML = `Tipo: <span> NORMAL</span> </br></br>`
    Paragrafo.innerHTML += `Nome: ${Carro.Info_Basicas()[0]} </br>`
    Paragrafo.innerHTML += `Portas: ${Carro.Info_Basicas()[1]} </br>`
    Paragrafo.innerHTML += `Cor: ${Carro.Info_Basicas()[2]} </br>`
    Paragrafo.innerHTML += `Peso: ${Carro.Info_Basicas()[3]} </br>`
    Caixa_Resultado.appendChild(Paragrafo)
}
const Radio_Selecionado = () => {
    let Radios = document.querySelectorAll('input[name="Nradio"]')
    if (Radios[0].checked) {
        Radio_Militar()
    } else if (Radios[1].checked) {
        Radio_Normal()
    } else {
        window.alert("[ERRO!!!] Selecione um tipo de veiculo!")
    }
}
const Limpar_campos = () => {
    let campos = [Nome, Portas, Blindagem, Municao]
    for (let campo of campos) {
        campo.value = "";
    }
}
const Validar_Radio_Militar = () => {
   if(Nome.value.length == 0 || Portas.value.length == 0 || Blindagem.value.length == 0 || Municao.value.length == 0 ){
     return window.alert("[ERRO!!!] Preencha todos os campos")
   }
}
const Validar_Radio_Normal = ()=>{
    if(Nome.value.length == 0 || Portas.value.length == 0){
        return window.alert("[ERRO!!!] Preencha todos os campos")
    }
}
Radios[0].addEventListener("click", () => {
    Limpar_campos()
    Atributos.map((campo => campo.removeAttribute("disabled")))
})
Radios[1].addEventListener("click", () => {
    Limpar_campos()
    Atributos.map((campo => campo.setAttribute("disabled", "desabilitar")))
})
Bnt_Adicionar.addEventListener("click", () => {
    Validar_Radio_Militar()
    Radio_Selecionado()
    Limpar_campos()
    Nome.focus()

})