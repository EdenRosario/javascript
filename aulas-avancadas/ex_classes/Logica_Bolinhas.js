const Palco = document.querySelector("#Palco")
const Numeros_de_Objetos = document.querySelector('#Numeros_de_Objetos')
const Txt_Quantidade = document.querySelector("#Txt_Quantidade")
const Bnt_Add = document.querySelector("#Bnt_Add")
const Bnt_Remover = document.querySelector("#Bnt_Remover")

let Largura_do_palco = Palco.offsetWidth;  // Correção de offseWidth
let Altura_do_Palco = Palco.offsetHeight; 
let Bolas = []
let Numero_de_Bolas = 0

class Bola {
    constructor(arrayBolas, Palco) {
        this.tamanho = Math.floor(Math.random() * 15) + 10
        this.r = Math.floor(Math.random() * 255)
        this.g = Math.floor(Math.random() * 255)
        this.b = Math.floor(Math.random() * 255)
        this.posicao_x = Math.floor(Math.random() * (Largura_do_palco - this.tamanho))
        this.posicao_y = Math.floor(Math.random() * (Altura_do_Palco - this.tamanho))
        this.velocidade_x = Math.floor(Math.random() * 2) + 0.5
        this.velocidade_y = Math.floor(Math.random() * 2) + 0.5
        this.direcao_x = (Math.random() * 10) > 5 ? 1 : -1
        this.direcao_y = (Math.random() * 10) > 5 ? 1 : -1
        this.palco = Palco
        this.arrayBolas = arrayBolas
        this.id = Date.now() + "_" + Math.floor(Math.random() * 1000000000000000000)
        this.desenhar()
        this.controle = setInterval(this.controlar,10)
        this.eu = document.getElementById(this.id)
        Numero_de_Bolas++
        Numeros_de_Objetos.innerHTML = Numero_de_Bolas
    }
    minhaPos = () => {
        return this.arrayBolas.indexOf(this)
    }
    remover = () => {
        clearInterval(this.controle)
        Bolas = Bolas.filter((el) => {
            if (el.id != this.id) {
                return el
            }
        })
        this.eu.remove()
        Numero_de_Bolas--
        Numeros_de_Objetos.innerHTML = Numero_de_Bolas
    }
    desenhar = () => {
        const div = document.createElement("div")
        div.setAttribute("id", this.id)
        div.setAttribute("class", "Bola")
        div.setAttribute("style",
            `left:${this.posicao_x}px;
             top:${this.posicao_y}px; 
             width: ${this.tamanho}px;
             height: ${this.tamanho}px;
             background-color:rgb(${this.r}, ${this.g}, ${this.b}) `
        )
        this.palco.appendChild(div)
    }
    controle_bordas=()=>{
        if(this.posicao_x + this.tamanho >= Largura_do_palco){
            this.direcao_x = -1
        }else if(this.posicao_x <= 0){
            this.direcao_x = 1
        }
        if(this.posicao_y + this.tamanho >= Largura_do_palco){
            this.direcao_y = -1
        }else if(this.posicao_y <= 0){
            this.direcao_y = 1
        }
    }
    controlar = () => {
        this.controle_bordas()
        this.posicao_x+=this.direcao_x*this.velocidade_x
        this.posicao_y+=this.direcao_y*this.velocidade_y
        this.eu.setAttribute("style",
            `left:${this.posicao_x}px;
             top:${this.posicao_y}px; 
             width: ${this.tamanho}px;
             height: ${this.tamanho}px;
             background-color:rgb(${this.r}, ${this.g}, ${this.b}) `
        )
        if((this.posicao_x > Largura_do_palco) || (this.posicao_y > Largura_do_palco)){
            this.remover()
        }
    }

}
window.addEventListener("resize", (evt) => {
    Largura_do_palco = Palco.offseWidth
    Altura_do_Palco = Palco.offseHeight
})

Bnt_Add.addEventListener("click", () => {
    const Quantidade = Txt_Quantidade.value
    for (let i = 0; i < Quantidade; i++) {
        Bolas.push(new Bola(Bolas,Palco))
    }
})
Bnt_Remover.addEventListener("click", () => {
    Bolas.map((b) => {
        b.remover()
    })
})