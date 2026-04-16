let Nome = document.querySelector("#Inome")
let Blindagem = document.querySelector("#Iblindagem")
let Portas = document.querySelector("#Iportas")
let Municao = document.querySelector("#Imunicao")
const Bnt_Adicionar = document.querySelector("#Bnt_Adicionar")
const Bnt_Remover = document.querySelector("#Bnt_Remover")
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

//Class Mlitar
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
//Class Normal
const Criar_Botao = () => {
    let Button_Remover = document.createElement("div")
    Button_Remover.setAttribute("class", "Butons")
    Button_Remover.innerHTML = "Excluir"
    return Button_Remover
}
const Criar_Class_Militar = () => {
    const Carro_1 = new Carro_Militar(Nome.value, Portas.value, Blindagem.value, Municao.value)
    const Sub_Caixa = document.createElement("div")
    Sub_Caixa.setAttribute("class", "Cadastro_Carro")
    Sub_Caixa.innerHTML = "Tipo: <span>MILITAR</span> </br>"
    Sub_Caixa.innerHTML += `Nome: ${Carro_1.Info_Basicas()[0]} </br>`
    Sub_Caixa.innerHTML += `Portas: ${Carro_1.Info_Basicas()[1]} </br>`
    Sub_Caixa.innerHTML += `cor: ${Carro_1.Info_Basicas()[2]} </br>`
    Sub_Caixa.innerHTML += `Blindagem: ${Carro_1.Info_Basicas()[3]} </br>`
    Sub_Caixa.innerHTML += `Munição: ${Carro_1.Info_Basicas()[4]} </br>`
    Sub_Caixa.innerHTML += `Peso: ${Carro_1.Info_Basicas()[5]} </br>`
    return Sub_Caixa
}
const Criar_Class_Normal = () => {
    const Carro_2 = new Carro_Normal(Nome.value, Portas.value)
    const Sub_Caixa = document.createElement("div")
    Sub_Caixa.setAttribute("class", "Cadastro_Carro")
    Sub_Caixa.innerHTML = `Tipo: <span> NORMAL</span> </br></br>`
    Sub_Caixa.innerHTML += `Nome: ${Carro_2.Info_Basicas()[0]} </br>`
    Sub_Caixa.innerHTML += `Portas: ${Carro_2.Info_Basicas()[1]} </br>`
    Sub_Caixa.innerHTML += `Cor: ${Carro_2.Info_Basicas()[2]} </br>`
    Sub_Caixa.innerHTML += `Peso: ${Carro_2.Info_Basicas()[3]} </br>`
    return Sub_Caixa
}
const Radio_Militar = () => {
    const Class_Militar = Criar_Class_Militar()
    const Button_Remover = Criar_Botao()
    if (Nome.value.length == 0 || Portas.value.length == 0 || Blindagem.value.length == 0 || Municao.value.length == 0) {
        return window.alert("[ERRO!!!] Preencha todos os campos")
    } else {
        Caixa_Resultado.appendChild(Class_Militar)
        Class_Militar.appendChild(Button_Remover)
    }
    Button_Remover.addEventListener("click", (evt) => {
        let ele = evt.target
        Caixa_Resultado.removeChild(ele.parentNode)
    })
    return Class_Militar
}
const Radio_Normal = () => {
    const Class_Normal = Criar_Class_Normal()
    const Button_Remover = Criar_Botao()
    if (Nome.value.length == 0 || Portas.value.length == 0) {
        return window.alert("[ERRO!!!] Preencha todos os campos")
    } else {
    Caixa_Resultado.appendChild(Class_Normal)
    Class_Normal.appendChild(Button_Remover)
    }
    Button_Remover.addEventListener("click", (evt)=>{
     let ele = evt.target
     Caixa_Resultado.removeChild(ele.parentNode)
    })
    return Class_Normal
}
const Radio_Selecionado = () => {
    let Radios = document.querySelectorAll('input[name="Nradio"]')
    if (Radios[0].checked) {
        Radio_Militar() 
    } else if (Radios[1].checked) {
        Radio_Normal() 
    }
}
const Limpar_campos = () => {
    let campos = [Nome, Portas, Blindagem, Municao]
    for (let campo of campos) {
        campo.value = "";
    }
}
const Limpar_Cadastros = () => {
    Caixa_Resultado.innerHTML = "";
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
   const Class_Selecionada = Radio_Selecionado()
   Class_Selecionada
    Limpar_campos()
    Nome.focus()
})
Bnt_Remover.addEventListener("click", () => {
    Limpar_Cadastros()
})

