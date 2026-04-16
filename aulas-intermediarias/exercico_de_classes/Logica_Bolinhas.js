const Palco = document.querySelector("#Palco")
const Numeros_de_Objetos = document.querySelector('#Numeros_de_Objetos')
const Txt_Quantidade = document.querySelector("#Txt_Quantidade")
const Bnt_Add = document.querySelector("#Bnt_Add")
const Bnt_Remover = document.querySelector("#Bnt_Remover")

let Largura_do_palco = Palco.offseWidth
let Altura_do_Palco = Palco.offseHeight
let Bolas = []
let Numero_de_Bolas = 0

class Bola{
    constructor(){
       this.tamanho = Math.floor(Math.random()*15)+10
       this.r = Math.floor(Math.random()*255) 
       this.g = Math.floor(Math.random()*255) 
       this.b = Math.floor(Math.random()*255) 
       this.posicao_x = Math.floor(Math.random()*(Largura_do_palco-this.tamanho))
       this.posicao_y = Math.floor(Math.random()*(Altura_do_Palco-this.tamanho))
    }
}
window.addEventListener("resize", (evt) => {
    Largura_do_palco = Palco.offseWidth
    Altura_do_Palco = Palco.offseHeight
})

Bnt_Add.addEventListener("click",()=>{
    const Quantidade = Txt_Quantidade.value
    for(let i = 0; i < Quantidade; i++){
        //instanciar novas bolinhas
    }
})
Bnt_Remover.addEventListener("click",()=>{
    Bolas.map((b)=>{
        //Remover bolinhas
    })
})